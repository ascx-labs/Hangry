"use client";

import { memo, useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import { ColorPicker } from "@/hangry/components/color-picker";
import { toast } from "@/hangry/components/toast";
import type { StudioProps } from "@/hangry/shader/interactive-field.shared";
import ComponentPreview from "./component-preview";

const initial = { speed: 1, intensity: 1, tint: "" };
type Settings = typeof initial;
type Props = { name: string; componentName: string; effect: ComponentType<StudioProps> };
const hex = /^#[a-f0-9]{6}$/i;

function readSettings() {
  const query = new URLSearchParams(location.search);
  function number(key: string) {
    const value = Number(query.get(key) ?? 1);
    return Number.isFinite(value) ? Math.min(2, Math.max(0, value)) : 1;
  }
  const tint = query.get("tint") ?? "";
  return {
    speed: number("speed"),
    intensity: number("intensity"),
    tint: hex.test(tint) ? tint : "",
  };
}
function shareLink(settings: Settings) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(settings)) url.searchParams.set(key, String(value));
  return url.href;
}
async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard");
  } catch {
    toast.error("Clipboard access is unavailable.");
  }
}
function save(canvas: HTMLCanvasElement, name: string) {
  canvas.toBlob((blob) => {
    if (!blob) {
      toast.error("Could not capture this frame.");
      return;
    }
    const link = document.createElement("a");
    link.download = name + ".png";
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
}
const PerformanceReadout = memo(function PerformanceReadout({
  frames,
}: {
  frames: React.RefObject<number>;
}) {
  const [fps, setFps] = useState<number | null>(null);
  useEffect(() => {
    let then = performance.now();
    let last = 0;
    const timer = setInterval(() => {
      const now = performance.now();
      if (frames.current) setFps(Math.round(((frames.current - last) * 1000) / (now - then)));
      last = frames.current;
      then = now;
    }, 1000);
    return () => clearInterval(timer);
  }, [frames]);
  return (
    <span className="text-xs text-muted-foreground tabular-nums">
      {fps === null ? "Waiting for GPU" : fps + " FPS"}
    </span>
  );
});

export const ShaderPlayground = memo(function ShaderPlayground({
  effect: Effect,
  name,
  componentName,
}: Props) {
  const [settings, setSettings] = useState(initial);
  const [pickerKey, setPickerKey] = useState(0);
  const capture = useRef<() => HTMLCanvasElement | undefined>(undefined);
  const frames = useRef(0);
  useEffect(() => {
    const load = () => {
      setSettings(readSettings());
      setPickerKey((k) => k + 1);
    };
    queueMicrotask(load);
    window.addEventListener("popstate", load);
    return () => window.removeEventListener("popstate", load);
  }, [name]);
  const onDraw = useCallback((snapshot: () => HTMLCanvasElement | undefined) => {
    frames.current++;
    capture.current = snapshot;
  }, []);
  function replace(next: Settings) {
    setSettings(next);
    setPickerKey((k) => k + 1);
  }
  function randomize() {
    const random = () => Math.round((0.35 + Math.random() * 1.35) * 100) / 100;
    replace({
      speed: random(),
      intensity: random(),
      tint:
        "#" +
        Math.floor(Math.random() * 16777216)
          .toString(16)
          .padStart(6, "0"),
    });
  }
  const { speed, intensity, tint } = settings;
  const snippet = `import { ${componentName} } from "@/components/hangry-ui/shader/${name}";\n\n<${componentName} speed={${speed}} intensity={${intensity}}${tint ? ' tint="' + tint + '"' : ""} className="min-h-96" />`;
  return (
    <>
      <ComponentPreview fullBleed className="min-h-[clamp(24rem,58dvh,42rem)]!">
        <Effect {...settings} onDraw={onDraw} className="size-full" />
      </ComponentPreview>
      <section
        aria-label="Shader controls"
        className="mb-10 grid gap-4 rounded-2xl border border-border bg-card p-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="typography-section-title">Playground</h2>
          <PerformanceReadout frames={frames} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Slider
            label="Speed"
            value={speed}
            min={0}
            max={2}
            step={0.01}
            onValueChange={(value) => setSettings((s) => ({ ...s, speed: value }))}
          />
          <Slider
            label="Intensity"
            value={intensity}
            min={0}
            max={2}
            step={0.01}
            onValueChange={(value) => setSettings((s) => ({ ...s, intensity: value }))}
          />
        </div>
        <details>
          <summary className="cursor-pointer text-sm font-medium">
            Palette · {tint || "Original"}
          </summary>
          <div className="mt-3 max-w-sm">
            <ColorPicker
              key={pickerKey}
              label="Tint"
              defaultValue={tint || "#8b98ff"}
              onValueChange={(value) => {
                if (hex.test(value)) setSettings((s) => ({ ...s, tint: value }));
              }}
            />
            <Button
              variant="ghost"
              size="compact"
              onClick={() => replace({ ...settings, tint: "" })}
            >
              Original colors
            </Button>
          </div>
        </details>
        <div className="flex flex-wrap gap-2">
          <Button size="compact" variant="outline" onClick={randomize}>
            Randomize
          </Button>
          <Button size="compact" variant="ghost" onClick={() => replace(initial)}>
            Reset
          </Button>
          <Button size="compact" variant="outline" onClick={() => copy(shareLink(settings))}>
            Copy link
          </Button>
          <Button
            size="compact"
            variant="outline"
            onClick={() => {
              const canvas = capture.current?.();
              if (canvas) save(canvas, name);
              else toast.error("PNG export requires a WebGPU frame.");
            }}
          >
            Save PNG
          </Button>
          <Button size="compact" onClick={() => copy(snippet)}>
            Copy code
          </Button>
        </div>
      </section>
    </>
  );
});
