"use client";

import { memo, useCallback, useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { LazyMotion, domAnimation, useAnimationControls, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";

interface SheetProps {
  resizable?: boolean;
  side?: "top" | "right" | "bottom" | "left";
  triggerLabel?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

type Side = NonNullable<SheetProps["side"]>;
const SheetResizeHandle = memo(function SheetResizeHandle({
  side,
  animation,
}: Readonly<{
  side: Side;
  animation: ReturnType<typeof useAnimationControls>;
}>) {
  const horizontal = side === "left" || side === "right";
  const grip = useRef<HTMLInputElement>(null);
  const drag = useRef<{ id: number; origin: number; size: number } | null>(null);
  const direction = side === "right" || side === "bottom" ? -1 : 1;
  const edge = {
    left: "right-0 top-1/2 -translate-y-1/2",
    right: "left-0 top-1/2 -translate-y-1/2",
    top: "bottom-0 left-1/2 -translate-x-1/2",
    bottom: "top-0 left-1/2 -translate-x-1/2",
  }[side];

  const syncGrip = useCallback(() => {
    const sheet = grip.current?.closest("dialog");
    const input = grip.current;
    if (!sheet || !input) return;
    const max = Math.max(
      1,
      horizontal ? window.innerWidth - 32 : Math.floor(window.innerHeight * 0.85),
    );
    input.min = String(Math.min(horizontal ? 240 : 96, max));
    input.max = String(max);
    input.value = String(horizontal ? sheet.offsetWidth : sheet.offsetHeight);
    input.setAttribute("aria-valuetext", input.value + " pixels");
  }, [horizontal]);

  useEffect(() => {
    const node = grip.current?.closest("dialog");
    if (!node) return;
    const observer = new ResizeObserver(() => {
      if (node.open && !drag.current) syncGrip();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [syncGrip]);

  function resize(size: number) {
    const input = grip.current;
    if (!input || input.closest("dialog")?.style.overflow === "hidden") return;
    input.value = String(Math.round(size));
    input.setAttribute("aria-valuetext", input.value + " pixels");
    animation.set(horizontal ? { width: input.valueAsNumber } : { height: input.valueAsNumber });
  }

  return (
    <div
      className={`absolute z-20 grid place-items-center rounded-md has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring ${edge} ${horizontal ? "h-24 w-5" : "h-5 w-24"}`}
    >
      <span
        aria-hidden="true"
        data-slot="sheet-handle"
        className={`rounded-full bg-muted-foreground/60 ${horizontal ? "h-10 w-1" : "h-1 w-10"}`}
      />
      <input
        ref={grip}
        type="range"
        aria-label={horizontal ? "Resize sheet width" : "Resize sheet height"}
        aria-orientation={horizontal ? "horizontal" : "vertical"}
        className={`absolute inset-0 size-full touch-none opacity-0 ${horizontal ? "cursor-ew-resize" : "cursor-ns-resize"}`}
        onFocus={syncGrip}
        onChange={(event) => {
          if (!drag.current) resize(event.currentTarget.valueAsNumber);
        }}
        onPointerDown={(event) => {
          if (event.button !== 0 || !event.isPrimary) return;
          event.preventDefault();
          const input = event.currentTarget;
          input.focus({ preventScroll: true });
          syncGrip();
          input.setPointerCapture(event.pointerId);
          drag.current = {
            id: event.pointerId,
            origin: horizontal ? event.clientX : event.clientY,
            size: input.valueAsNumber,
          };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId) return;
          resize(
            start.size + direction * ((horizontal ? event.clientX : event.clientY) - start.origin),
          );
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onKeyDown={(event) => {
          syncGrip();
          const delta: Record<string, number> = {
            ArrowLeft: -1,
            ArrowRight: 1,
            ArrowUp: -1,
            ArrowDown: 1,
          };
          const input = event.currentTarget;
          if (event.key === "Home" || event.key === "End") {
            event.preventDefault();
            resize(Number(event.key === "Home" ? input.min : input.max));
          } else if (delta[event.key]) {
            event.preventDefault();
            resize(input.valueAsNumber + direction * delta[event.key] * (event.shiftKey ? 48 : 16));
          }
        }}
      />
    </div>
  );
});

function useSheetMotion(side: Side) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const animation = useAnimationControls();
  const textAnimation = useAnimationControls();
  const reducedMotion = useReducedMotion();
  const closing = useRef(false);

  const horizontal = side === "left" || side === "right";
  const translate = (value: string | number) =>
    horizontal ? { x: value, y: 0 } : { x: 0, y: value };
  const offset =
    side === "left" || side === "top"
      ? "calc(-100% - var(--spacing) * 4)"
      : "calc(100% + var(--spacing) * 4)";
  const placement = {
    bottom: "inset-x-0 bottom-4 top-auto mx-auto max-h-[85dvh] w-full sm:max-w-xl",
    top: "inset-x-0 top-4 bottom-auto mx-auto max-h-[85dvh] w-full sm:max-w-xl",
    left: "top-1/2 bottom-auto left-4 right-auto -translate-y-1/2 max-h-[calc(100dvh-var(--spacing)*8)] w-[calc(100%-var(--spacing)*8)] max-w-[calc(100%-2rem)]!",
    right:
      "top-1/2 bottom-auto right-4 left-auto -translate-y-1/2 max-h-[calc(100dvh-var(--spacing)*8)] w-[calc(100%-var(--spacing)*8)] max-w-[calc(100%-2rem)]!",
  }[side];
  const expandedWidth = horizontal ? "min(28rem, calc(100% - 2rem))" : "100%";
  const expandedHeight = horizontal ? "calc(100dvh - var(--spacing) * 8)" : "auto";

  const textVariants = {
    hidden: {
      opacity: 0,
      y: "calc(var(--spacing) * 3)",
      transition: { duration: reducedMotion ? 0 : 0.12 },
    },
    visible: { opacity: 1, y: 0 },
  };

  const openSheet = async () => {
    const sheet = dialog.current;
    if (!sheet || sheet.open) return;
    textAnimation.set("hidden");
    animation.set({ x: 0, y: 0, opacity: 0, width: expandedWidth, height: expandedHeight });
    // Motion renders on the next frame; measure the natural size immediately on reopen.
    sheet.style.width = expandedWidth;
    sheet.style.height = expandedHeight;
    sheet.setAttribute("closedby", "any");
    sheet.showModal();
    const { width, height } = sheet.getBoundingClientRect();
    const spacing = 4;
    sheet.style.overflow = "hidden";
    animation.set({
      width: reducedMotion ? width : Math.min(spacing * 36, width),
      height: reducedMotion ? height : Math.min(spacing * 16, height),
      ...translate(reducedMotion ? 0 : offset),
      opacity: 0,
    });
    await animation.start({
      ...translate(0),
      opacity: 1,
      transition: reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 30 },
    });
    if (!sheet.open || closing.current) return;
    await animation.start({
      width,
      height,
      transition: { duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] },
    });
    if (!sheet.open || closing.current) return;
    animation.set({ width: expandedWidth, height: expandedHeight });
    sheet.style.overflow = "";
    void textAnimation.start("visible");
  };

  const closeSheet = async () => {
    const sheet = dialog.current;
    if (!sheet?.open || closing.current) return;
    closing.current = true;
    animation.stop();
    textAnimation.stop();
    sheet.style.overflow = "hidden";
    const { width, height } = sheet.getBoundingClientRect();
    const spacing = 4;
    animation.set({ width, height });
    await textAnimation.start("hidden");
    await animation.start({
      width: reducedMotion ? width : Math.min(spacing * 36, width),
      height: reducedMotion ? height : Math.min(spacing * 16, height),
      transition: { duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] },
    });
    await animation.start({
      ...translate(reducedMotion ? 0 : offset),
      opacity: 0,
      transition: { duration: reducedMotion ? 0 : 0.2, ease: "easeIn" },
    });
    sheet.close();
    sheet.style.overflow = "";
    closing.current = false;
  };

  return {
    dialog,
    id,
    animation,
    textAnimation,
    reducedMotion,
    horizontal,
    translate,
    offset,
    placement,
    textVariants,
    openSheet,
    closeSheet,
  };
}

export const Sheet = memo(function Sheet({
  resizable = true,
  side = "bottom",
  triggerLabel = "Open sheet",
  title = "Make yourself at home",
  description = "A little space for your next action. Press Escape or close to return.",
  children,
  className = "",
}: Readonly<SheetProps>) {
  const {
    dialog,
    id,
    animation,
    textAnimation,
    reducedMotion,
    horizontal,
    translate,
    offset,
    placement,
    textVariants,
    openSheet,
    closeSheet,
  } = useSheetMotion(side);
  return (
    <LazyMotion features={domAnimation} strict>
      <div className={className}>
        <Button type="button" aria-haspopup="dialog" onClick={() => void openSheet()}>
          {triggerLabel}
        </Button>
        <m.dialog
          ref={dialog}
          initial={{ ...translate(offset), opacity: 0 }}
          animate={animation}
          onCancel={(event) => {
            event.preventDefault();
            void closeSheet();
          }}
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-description`}
          data-side={side}
          className={`fixed my-0 max-w-none overflow-hidden rounded-lg surface-raised p-0 text-card-foreground backdrop:bg-scrim/60 ${placement}`}
        >
          {resizable ? <SheetResizeHandle side={side} animation={animation} /> : null}
          <div className="h-full max-h-[inherit] overflow-auto">
            <Card
              title=""
              description=""
              className={`relative max-w-none! border-0! ${horizontal ? "min-h-full" : ""}`}
            >
              <m.div
                className="absolute top-3 right-3 z-10"
                initial="hidden"
                animate={textAnimation}
                variants={{
                  hidden: { opacity: 0, visibility: "hidden" },
                  visible: { opacity: 1, visibility: "visible" },
                }}
                transition={{ duration: reducedMotion ? 0 : 0.15 }}
              >
                <Button
                  type="button"
                  variant="ghost"
                  aria-label="Close sheet"
                  onClick={() => void closeSheet()}
                  className="size-11 p-0!"
                >
                  <X aria-hidden="true" size={24} />
                </Button>
              </m.div>
              <m.div
                initial="hidden"
                animate={textAnimation}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.18 } },
                }}
              >
                <m.div
                  className="flex items-start justify-between gap-4 pr-12"
                  variants={textVariants}
                  transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
                >
                  <h2 id={`${id}-title`} className="typography-section-title">
                    {title}
                  </h2>
                </m.div>
                <m.p
                  variants={textVariants}
                  transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
                  id={`${id}-description`}
                  className="mt-3 typography-body"
                >
                  {description}
                </m.p>
                {children ? (
                  <m.div
                    className="mt-6"
                    variants={textVariants}
                    transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
                  >
                    {children}
                  </m.div>
                ) : null}
              </m.div>
            </Card>
          </div>
        </m.dialog>
      </div>
    </LazyMotion>
  );
});
