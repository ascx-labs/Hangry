"use client";

import { memo, useEffect, useId, useRef, useState, type ComponentProps } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "cn";

/* eslint-disable @next/next/no-img-element */

interface LightboxProps extends Omit<ComponentProps<"button">, "children" | "onClick" | "type"> {
  src: string;
  alt: string;
  caption?: string;
  triggerLabel?: string;
  thumbnailClassName?: string;
}

export const Lightbox = memo(function Lightbox({
  src,
  alt,
  caption,
  triggerLabel = "View image",
  thumbnailClassName = "size-12 rounded-md object-cover",
  className = "",
  ...props
}: LightboxProps) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reducedMotion = useReducedMotion();
  const captionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in dialog) return;

    let pressedOutside = false;
    const isOutside = (event: PointerEvent) => {
      const bounds = dialog.getBoundingClientRect();
      return (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      );
    };
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <>
      <button
        {...props}
        type="button"
        aria-label={`${triggerLabel}: ${alt}`}
        onClick={() => {
          setZoom(1);
          setOpen(true);
        }}
        className={cn(
          "mx-auto flex w-fit items-center gap-3 rounded-lg border border-border bg-background py-1.5 pl-1.5 pr-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className,
        )}
      >
        <img src={src} alt="" loading="lazy" className={thumbnailClassName} />
        {triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={caption ?? alt}
        aria-describedby={caption ? captionId : undefined}
        {...({ closedby: "any" } as { closedby: "any" })}
        onClose={() => setOpen(false)}
        className="m-auto h-[90dvh] w-[min(92vw,80rem)] max-h-[90dvh] max-w-none overscroll-contain overflow-visible border-0 bg-transparent p-0 text-foreground backdrop:bg-scrim/80 [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain"
      >
        <button
          type="button"
          aria-label="Close image"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="fixed top-4 right-4 z-50 inline-flex size-11 items-center justify-center rounded-full border border-on-media/20 bg-scrim/60 text-on-media shadow-lg backdrop-blur transition-colors hover:bg-scrim/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-media"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
          animate={
            open || reducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 12, scale: 0.98 }
          }
          transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
          className="relative flex h-full min-h-0 w-full flex-col items-center gap-3 px-2 pt-4 pb-2"
        >
          <div className="flex min-h-0 max-h-[calc(90dvh-3rem)] w-full flex-1 items-center justify-center overflow-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              aria-label={zoom > 1 ? "Reset image zoom" : "Zoom image"}
              title="Double-click to zoom or reset"
              onDoubleClick={() => setZoom((value) => (value > 1 ? 1 : 2))}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setZoom((value) => (value > 1 ? 1 : 2));
              }}
              data-zoomed={zoom > 1}
              className="block cursor-zoom-in rounded-lg border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-ring data-[zoomed=true]:cursor-zoom-out"
            >
              <img
                src={src}
                alt={alt}
                className="h-auto max-h-[calc(90dvh-3rem)] max-w-full origin-center rounded-lg object-contain"
                style={{
                  transform: `scale(${zoom})`,
                  transition: reducedMotion ? "none" : "transform 180ms ease-out",
                }}
              />
            </button>
          </div>
          {caption && (
            <p id={captionId} className="typography-caption text-center text-on-media!">
              {caption}
            </p>
          )}
        </motion.div>
      </dialog>
    </>
  );
});
