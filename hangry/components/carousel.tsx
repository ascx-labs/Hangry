"use client";

import {
  Children,
  memo,
  useEffect,
  useId,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, LazyMotion, domMax, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/hangry/components/button";
import { AspectRatio } from "@/hangry/components/aspect-ratio";

interface CarouselProps {
  children?: ReactNode;
  label?: string;
  className?: string;
}

export const Carousel = memo(function Carousel({
  children,
  label = "Featured collection",
  className,
}: CarouselProps = {}) {
  const slides =
    children === undefined
      ? ["A fresh perspective.", "Space to explore.", "Something worth making."]
      : Children.toArray(children);
  const state = useSlides(slides.length);
  const { navigation, playing, setPlaying, id, reducedMotion, index, move, onKeyDown } = state;
  if (!slides.length) {
    return null;
  }
  return (
    <LazyMotion features={domMax} strict>
      <section
        aria-roledescription="carousel"
        aria-label={label}
        className={cn("w-full max-w-sm min-w-0", className)}
        onPointerEnter={() => setPlaying(false)}
        onFocusCapture={() => setPlaying(false)}
      >
        <AspectRatio
          id={id}
          ratio={9 / 16}
          className="overflow-hidden rounded-lg border border-border bg-card"
        >
          <AnimatePresence initial={false} custom={navigation.direction}>
            <m.fieldset
              key={`${slides.length}-${index}`}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              className={cn(
                "absolute inset-0 flex touch-pan-y items-center justify-center will-change-transform",
                "typography-section-title",
              )}
              custom={navigation.direction}
              variants={{
                enter: { opacity: 0, scale: reducedMotion ? 1 : 0.98 },
                visible: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: reducedMotion ? 1 : 1.02 },
              }}
              initial="enter"
              animate="visible"
              exit="exit"
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 170, damping: 28, mass: 1 }
              }
              drag={slides.length > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              dragMomentum={false}
              dragTransition={{ bounceStiffness: 230, bounceDamping: 30 }}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 40 || Math.abs(info.velocity.x) > 500) {
                  const direction = Math.abs(info.offset.x) > 40 ? info.offset.x : info.velocity.x;
                  move(direction < 0 ? 1 : -1);
                }
              }}
            >
              {slides[index]}
            </m.fieldset>
          </AnimatePresence>
        </AspectRatio>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <SlidePicker slides={slides} state={state} />
          <div className="ml-auto flex items-center gap-2">
            {slides.length > 1 && !reducedMotion && (
              <Button
                variant="ghost"
                aria-label="Carousel autoplay"
                aria-pressed={playing}
                title={playing ? "Pause autoplay" : "Resume autoplay"}
                onClick={() => setPlaying((value) => !value)}
                className="size-11 shrink-0 p-0!"
              >
                {playing ? (
                  <Pause size={18} aria-hidden="true" />
                ) : (
                  <Play size={18} aria-hidden="true" />
                )}
              </Button>
            )}
            <Button
              variant="ghost"
              aria-label="Previous slide"
              aria-controls={id}
              disabled={slides.length < 2}
              onClick={() => move(-1)}
              onKeyDown={onKeyDown}
              className="size-11 shrink-0 p-0!"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              aria-label="Next slide"
              aria-controls={id}
              disabled={slides.length < 2}
              onClick={() => move(1)}
              onKeyDown={onKeyDown}
              className="size-11 shrink-0 p-0!"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </Button>
          </div>
        </div>
        <p aria-live="polite" aria-atomic="true" className="sr-only">
          Slide {index + 1} of {slides.length}
        </p>
      </section>
    </LazyMotion>
  );
});

function useSlides(count: number) {
  const [navigation, setNavigation] = useState({ position: 0, direction: 1 });
  const [playing, setPlaying] = useState(true);
  const id = useId();
  const reducedMotion = useReducedMotion();
  const index = navigation.position % count;
  useEffect(() => {
    if (count < 2 || reducedMotion || !playing) return;
    const timer = window.setInterval(
      () =>
        setNavigation((previous) => ({
          position: ((previous.position % count) + 1) % count,
          direction: 1,
        })),
      4000,
    );
    return () => window.clearInterval(timer);
  }, [index, count, reducedMotion, playing]);

  const select = (next: number) =>
    setNavigation((previous) => ({
      position: next,
      direction: next > previous.position % count ? 1 : -1,
    }));
  const move = (step: number) =>
    setNavigation((previous) => ({
      position: ((previous.position % count) + step + count) % count,
      direction: step > 0 ? 1 : -1,
    }));
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      select(event.key === "Home" ? 0 : count - 1);
    }
  };

  return { navigation, playing, setPlaying, id, reducedMotion, index, select, move, onKeyDown };
}

const SlidePicker = memo(function SlidePicker({
  slides,
  state,
}: {
  slides: ReactNode[];
  state: ReturnType<typeof useSlides>;
}) {
  const { index, id, reducedMotion, select, onKeyDown } = state;
  if (slides.length < 2) return null;
  return (
    <div className="flex flex-wrap items-center" aria-label="Choose slide">
      {Children.map(slides, (_, slideIndex) => (
        <button
          type="button"
          aria-label={`Go to slide ${slideIndex + 1}`}
          aria-current={slideIndex === index ? "true" : undefined}
          aria-controls={id}
          onClick={() => select(slideIndex)}
          onKeyDown={onKeyDown}
          className="flex size-7 items-center justify-center focus-visible:outline-2 focus-visible:outline-ring"
        >
          <m.span
            aria-hidden="true"
            animate={{ width: slideIndex === index ? 20 : 8 }}
            transition={
              reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 250, damping: 30 }
            }
            className={cn(
              "relative h-1 overflow-hidden",
              slideIndex === index
                ? "bg-muted-foreground/40"
                : "bg-muted-foreground/40 hover:bg-muted-foreground",
            )}
          >
            {slideIndex === index && (
              <m.span
                key={index}
                className="absolute inset-0 origin-left bg-foreground"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={reducedMotion ? { duration: 0 } : { duration: 4, ease: "linear" }}
              />
            )}
          </m.span>
        </button>
      ))}
    </div>
  );
});
