"use client";
import { memo } from "react";
import {
  ColorPicker as Root,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerInput,
  ColorPickerSwatch,
} from "@ui-sdk/react/color-picker";

type ColorPickerProps = Readonly<{
  label: string;
  name?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}>;
export const ColorPicker = memo(function ColorPicker({
  label,
  name,
  defaultValue,
  onValueChange,
}: ColorPickerProps) {
  return (
    <Root
      aria-label={label}
      name={name}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      className="grid gap-4 rounded-xl border border-border bg-card p-4"
    >
      <span className="typography-label">{label}</span>
      <ColorPickerArea className="relative h-36 rounded-lg [background:var(--color-area-background)]">
        <ColorPickerAreaThumb className="absolute size-5 rounded-full border-2 border-background shadow-md [background:var(--color-picker-color)]" />
      </ColorPickerArea>
      <ColorPickerSlider
        channel="hue"
        className="relative h-4 rounded-full [background:var(--color-slider-background)]"
      >
        <ColorPickerSliderThumb className="absolute size-5 rounded-full border-2 border-background shadow-md [background:var(--color-picker-color)]" />
      </ColorPickerSlider>
      <div className="flex items-center gap-3">
        <ColorPickerSwatch className="size-10 shrink-0 rounded-lg border border-border [background:var(--color-picker-color)]" />
        <ColorPickerInput
          aria-label={label}
          className="min-w-0 flex-1 rounded-xl border border-input bg-muted/50 px-3 py-2 font-mono text-sm uppercase focus-visible:outline-ring"
        />
      </div>
    </Root>
  );
});
