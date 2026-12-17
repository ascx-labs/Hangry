import {
  clock,
  texture,
  effect,
  frame,
  frameLoop,
  init,
  sampler,
  surface,
  target,
  type Frame,
  type SurfaceOptions,
} from "vgpu";

type ShaderSource = Parameters<typeof effect>[1];
type Bindings = Parameters<ReturnType<typeof effect>["set"]>[0];

export interface PostProcessOptions {
  label: string;
  source: ShaderSource;
  uniforms?: (time: number, size: readonly [number, number]) => Bindings;
}

interface ShaderRendererOptions {
  label: string;
  uniforms: (
    time: number,
    size: readonly [number, number],
    gpu?: Awaited<ReturnType<typeof init>>,
  ) => Bindings;
  animated?: boolean;
  fps?: number;
  surface?: SurfaceOptions;
  postProcess?: PostProcessOptions;
  themeAware?: boolean;
  themeMask?: boolean;
  imageSrc?: string;
  secondSrc?: string;
  onDraw?: (capture: () => HTMLCanvasElement | undefined) => void;
  interactionMs?: number;
}

/** Owns one canvas effect. Components supply bindings and retain their own input/UI logic. */
export function createShaderRenderer(
  canvas: HTMLCanvasElement,
  source: ShaderSource,
  options: ShaderRendererOptions,
) {
  let closed = false;
  let session: ReturnType<typeof createSession> | undefined;
  function connect() {
    session = createSession(canvas, source, options, () => {
      if (closed) return;
      session?.dispose();
      connect();
    });
  }
  connect();
  return {
    render: () => session?.render(),
    dispose: () => {
      closed = true;
      session?.dispose();
      session = undefined;
    },
  };
}

type Gpu = Awaited<ReturnType<typeof init>>;
async function loadImage(gpu: Gpu, src: string, signal: AbortSignal) {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = src;
  await image.decode();
  signal.throwIfAborted();
  const bitmap = await createImageBitmap(image, { premultiplyAlpha: "none" });
  try {
    signal.throwIfAborted();
    const size: [number, number] = [bitmap.width, bitmap.height];
    const photo = texture(gpu, {
      kind: "2d",
      size,
      format: "rgba8unorm",
      usage: ["texture_binding", "copy_dst", "render_attachment"],
    });
    gpu.gpu.queue.copyExternalImageToTexture({ source: bitmap }, { texture: photo.gpu }, size);
    return { photo, photoSampler: sampler(gpu, { magFilter: "linear", minFilter: "linear" }) };
  } finally {
    bitmap.close();
  }
}

// Static canvases redraw on invalidation. Pointer-driven springs can request a bounded tail.
function schedule(
  canvas: HTMLCanvasElement,
  gpu: Gpu,
  draw: (current: Frame) => void,
  animated: boolean,
  fps: number,
  interactionMs: number,
) {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let visible = typeof IntersectionObserver === "undefined";
  let loop: ReturnType<typeof frameLoop> | undefined;
  let pending = 0;
  let timer = 0;
  let active = false;
  function stop() {
    loop?.stop();
    loop = undefined;
    cancelAnimationFrame(pending);
    pending = 0;
  }
  function sync() {
    if (controller.signal.aborted || !visible || document.hidden) {
      stop();
      return;
    }
    if (animated || active) {
      if (!loop) {
        cancelAnimationFrame(pending);
        pending = 0;
        loop = frameLoop(gpu, draw, { fps });
      }
    } else if (!pending) {
      loop?.stop();
      loop = undefined;
      pending = requestAnimationFrame(() => {
        pending = 0;
        if (!controller.signal.aborted) frame(gpu, draw);
      });
    }
  }
  const intersection = visible
    ? undefined
    : new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
  intersection?.observe(canvas);
  document.addEventListener("visibilitychange", sync, options);
  const resize = animated ? undefined : new ResizeObserver(sync);
  resize?.observe(canvas);
  if (!animated && interactionMs > 0) {
    const host = canvas.closest("[data-slot]") ?? canvas.parentElement;
    const wake = () => {
      active = true;
      sync();
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        active = false;
        sync();
      }, interactionMs);
    };
    for (const event of [
      "pointermove",
      "pointerdown",
      "pointerleave",
      "pointercancel",
      "pointerup",
      "click",
    ])
      host?.addEventListener(event, wake, options);
  }
  sync();
  return {
    render: sync,
    dispose() {
      controller.abort();
      stop();
      clearTimeout(timer);
      intersection?.disconnect();
      resize?.disconnect();
    },
  };
}

async function loadImages(device: Gpu, signal: AbortSignal, imageSrc?: string, secondSrc?: string) {
  if (!imageSrc) return {};
  const bindings = await loadImage(device, imageSrc, signal);
  if (!secondSrc || signal.aborted) return bindings;
  const second = await loadImage(device, secondSrc, signal);
  return { ...bindings, second: second.photo };
}

function createSession(
  canvas: HTMLCanvasElement,
  source: ShaderSource,
  {
    label,
    uniforms,
    animated = true,
    fps = 60,
    surface: surfaceOptions = { dpr: 1 },
    postProcess,
    themeAware = true,
    themeMask = false,
    imageSrc,
    secondSrc,
    onDraw,
    interactionMs = 0,
  }: ShaderRendererOptions,
  restart: () => void,
) {
  let disposed = false;
  let gpu: Awaited<ReturnType<typeof init>> | undefined;
  let output: ReturnType<typeof surface> | undefined;
  let scene: ReturnType<typeof target> | undefined;
  let themeObserver: MutationObserver | undefined;
  let light = themeAware && !document.documentElement.classList.contains("dark");
  const theme = () => ({ mode: [Number(light), Number(themeMask), 0, 0] });
  let sceneSampler: ReturnType<typeof sampler> | undefined;
  let shader: ReturnType<typeof effect> | undefined;
  let postShader: ReturnType<typeof effect> | undefined;
  const controller = new AbortController();
  let scheduler: ReturnType<typeof schedule> | undefined;
  let unsubscribeResize: (() => void) | undefined;

  // Read the current WebGPU texture before the browser presents and clears it.
  function capture() {
    if (disposed || !gpu || !canvas.isConnected) return;
    frame(gpu, draw);
    return canvas;
  }

  function draw(currentFrame: Frame) {
    if (!output || !shader || !gpu || disposed) return;
    const time = animated || interactionMs > 0 ? clock(gpu).time : 0;
    const renderTarget = scene ?? output;
    shader.set({ ...uniforms(time, renderTarget.size, gpu), theme: theme() });
    if (postShader && scene && sceneSampler) {
      postShader.set({
        theme: theme(),
        scene,
        sceneSampler,
        ...postProcess?.uniforms?.(time, output.size),
      });
      currentFrame.pass(scene, shader);
      currentFrame.pass(output, postShader);
    } else {
      currentFrame.pass(scene ?? output, shader);
    }
    canvas.style.opacity = "1";
    onDraw?.(capture);
  }

  canvas.style.opacity = "0";

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    controller.abort();
    scheduler?.dispose();
    themeObserver?.disconnect();

    unsubscribeResize?.();
    shader?.dispose();
    postShader?.dispose();
    output?.dispose();
    gpu?.dispose();
  };
  const render = () => scheduler?.render();
  function observeChanges() {
    if (output && scene && sceneSampler) {
      unsubscribeResize = output.onResize(({ width, height }) => {
        scene?.resize([width, height]);
        postShader?.set({
          scene,
          sceneSampler,
          ...postProcess?.uniforms?.(0, [width, height]),
        });
      });
    }
    if (themeAware) {
      themeObserver = new MutationObserver(() => {
        light = themeAware && !document.documentElement.classList.contains("dark");
        render();
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }
  }
  const start = async () => {
    const initialized = await init();
    if (disposed) {
      initialized.dispose();
      return;
    }
    gpu = initialized;
    void initialized.lost.then(() => {
      if (!disposed) restart();
    });
    const imageBindings = await loadImages(initialized, controller.signal, imageSrc, secondSrc);
    if (disposed) return;
    output = surface(gpu, canvas, surfaceOptions);
    scene = postProcess ? target(gpu, { size: output.size }) : undefined;
    sceneSampler = postProcess
      ? sampler(gpu, { minFilter: "linear", magFilter: "linear" })
      : undefined;
    light = themeAware && !document.documentElement.classList.contains("dark");
    shader = effect(gpu, source, {
      label,
      set: { ...imageBindings, ...uniforms(0, (scene ?? output).size, gpu), theme: theme() },
    });
    postShader = postProcess
      ? effect(gpu, postProcess.source, {
          label: postProcess.label,
          set: {
            theme: theme(),
            scene: scene,
            sceneSampler,
            ...postProcess.uniforms?.(0, output.size),
          },
        })
      : undefined;
    await shader.compile(scene ?? output);
    if (disposed) return;
    await postShader?.compile(output);
    if (disposed) return;

    observeChanges();
    scheduler = schedule(canvas, gpu, draw, animated, fps, interactionMs);
  };
  void start().catch((error: unknown) => {
    if (!disposed) {
      canvas.style.opacity = "0";
      console.warn(`${label} could not start; retaining its fallback:`, error);
      dispose();
    }
  });
  return { dispose, render };
}
