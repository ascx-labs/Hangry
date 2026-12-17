"use client";
import { memo } from "react";
import { useRef, useEffect, useMemo } from "react";
import { animate, useReducedMotion } from "motion/react";

type NumberTickerProps = Readonly<{
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
}>;
export const NumberTicker = memo(function NumberTicker({
  value,
  prefix,
  suffix,
  locale,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef(0);
  const reduced = useReducedMotion();
  const format = useMemo(() => new Intl.NumberFormat(locale ?? "en-US"), [locale]);
  const prefixText = prefix ?? "";
  const suffixText = suffix ?? "";
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) {
      element.textContent = format.format(value);
      last.current = value;
      return;
    }
    const animation = animate(last.current, value, {
      duration: 0.65,
      ease: "easeOut",
      onUpdate(next) {
        last.current = next;
        element.textContent = format.format(next);
      },
    });
    return () => animation.stop();
  }, [format, reduced, value]);
  return (
    <output
      className="text-4xl font-semibold tracking-tight tabular-nums"
      aria-label={prefixText + format.format(value) + suffixText}
    >
      <span aria-hidden="true">
        {prefix}
        <span ref={ref}>{format.format(value)}</span>
        {suffix}
      </span>
    </output>
  );
});
