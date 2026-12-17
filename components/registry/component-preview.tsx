"use client";

import {
  memo,
  useContext,
  useSyncExternalStore,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import { usePathname } from "next/navigation";
import { Expand, LayoutGrid, RectangleHorizontal, Shrink, Smartphone } from "lucide-react";
import { useReducedMotion } from "motion/react";
import * as motion from "motion/react-client";
import { cn } from "@/lib/cn";
import { Button } from "@/hangry/components/button";
import { toast } from "@/hangry/components/toast";
import { PreviewControls } from "./preview-navigation";
import SharedPreviewLayout from "@/components/registry/shared-preview-layout";

type ComponentPreviewProps = ComponentProps<"section"> & { fullBleed?: boolean };

const previewSizes = [
  { id: "wide", label: "Wide preview", icon: RectangleHorizontal, className: "" },
  { id: "phone", label: "Phone-width preview", icon: Smartphone, className: "max-w-[390px]" },
  {
    id: "card",
    label: "Card preview",
    icon: LayoutGrid,
    className: "h-[min(68dvh,36rem)]! min-h-0! max-w-4xl overflow-auto rounded-3xl",
  },
] as const;

function subscribeFullscreen(update: () => void) {
  document.addEventListener("fullscreenchange", update);
  return () => document.removeEventListener("fullscreenchange", update);
}

const ComponentPreview = memo(function ComponentPreview({
  children,
  className,
  fullBleed = false,
  ...props
}: ComponentPreviewProps) {
  const controls = useContext(PreviewControls);
  const pathname = usePathname();
  const [category, name] = pathname.split("/").filter(Boolean).slice(-2);
  const [previewSize, setPreviewSize] = useState<(typeof previewSizes)[number]>(previewSizes[0]);

  const previewRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const {
    onDrag,
    onDragCapture,
    onDragStart,
    onDragStartCapture,
    onDragEnd,
    onDragEndCapture,
    onAnimationStart,
    onAnimationStartCapture,
    ...sectionProps
  } = props;
  const layoutId =
    category === "components" && name ? `catalog-preview-${category}-${name}` : undefined;
  let contentClassName = "";

  if (category === "components" || category === "blocks" || category === "templates") {
    contentClassName = fullBleed
      ? "*:mx-auto *:max-w-5xl"
      : "*:max-w-[min(var(--container-5xl),calc(100%-2rem))]";
  } else if (!fullBleed) {
    contentClassName = "*:max-w-[min(var(--container-4xl),calc(100%-2rem))]";
  }

  function fullscreenTarget() {
    const preview = previewRef.current;
    return preview?.closest<HTMLElement>("[data-preview-host]") ?? preview;
  }

  const isFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => document.fullscreenElement?.isSameNode(fullscreenTarget()) ?? false,
    () => false,
  );

  async function toggleFullscreen() {
    const preview = fullscreenTarget();
    if (!preview) return;

    try {
      if (document.fullscreenElement === preview) {
        await document.exitFullscreen();
      } else {
        await preview.requestFullscreen();
      }
    } catch {
      toast.error("Could not toggle fullscreen preview. Please try again.");
    }
  }

  return (
    <SharedPreviewLayout
      containerRef={previewRef}
      layoutId={layoutId}
      dataSlot="component-preview"
      className="relative mx-auto mb-10 w-full max-w-7xl min-w-0 rounded-3xl p-4"
    >
      <motion.section
        aria-label="Component preview"
        {...sectionProps}
        onDragCapture={(event) => {
          onDragCapture?.(event);
          onDrag?.(event);
        }}
        onDragStartCapture={(event) => {
          onDragStartCapture?.(event);
          onDragStart?.(event);
        }}
        onDragEndCapture={(event) => {
          onDragEndCapture?.(event);
          onDragEnd?.(event);
        }}
        onAnimationStartCapture={(event) => {
          onAnimationStartCapture?.(event);
          onAnimationStart?.(event);
        }}
        data-preview-surface={category}
        layout={!reducedMotion}
        transition={{ layout: { duration: 0.45, ease: "easeInOut" } }}
        className={cn(
          "relative isolate mx-auto min-h-[max(24rem,calc(100dvh-8rem))] w-full min-w-0 scrollbar-none rounded-2xl bg-preview outline-2 outline-border [&::-webkit-scrollbar]:hidden",
          fullBleed
            ? "overflow-hidden *:absolute *:inset-0 *:size-full *:border-0!"
            : "grid place-items-center overflow-auto *:m-4 *:min-w-0",
          contentClassName,
          className,
          previewSize.className,
        )}
      >
        {children}
      </motion.section>
      {controls}
      <fieldset
        role="group"
        aria-label="Preview display"
        className="absolute top-7 left-1/2 z-10 hidden -translate-x-1/2 items-center divide-x divide-border overflow-hidden rounded-xl border border-border bg-card sm:flex"
      >
        {previewSizes.map((size) => (
          <Button
            key={size.id}
            type="button"
            variant="ghost"
            aria-label={size.label}
            aria-pressed={previewSize.id === size.id}
            title={size.label}
            className="size-9 min-h-9! shrink-0 rounded-none! p-0! text-muted-foreground focus-visible:-outline-offset-2! aria-pressed:bg-muted aria-pressed:text-foreground"
            onClick={() => setPreviewSize(size)}
          >
            <size.icon className="size-5" aria-hidden="true" />
          </Button>
        ))}
        <Button
          type="button"
          variant="ghost"
          aria-label="Fullscreen preview"
          aria-pressed={isFullscreen}
          title={isFullscreen ? "Exit fullscreen preview" : "Enter fullscreen preview"}
          className="size-9 min-h-9! shrink-0 rounded-none! p-0! text-muted-foreground focus-visible:-outline-offset-2! aria-pressed:bg-muted aria-pressed:text-foreground"
          onClick={toggleFullscreen}
        >
          {isFullscreen ? (
            <Shrink className="size-5" aria-hidden="true" />
          ) : (
            <Expand className="size-5" aria-hidden="true" />
          )}
        </Button>
      </fieldset>
    </SharedPreviewLayout>
  );
});

export default ComponentPreview;
