import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./film-burn-background.wgsl";

export type FilmBurnBackgroundProps = FieldProps;
export const FilmBurnBackground = memo(function FilmBurnBackground(
  props: FilmBurnBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="film-burn-background"
      fallback="linear-gradient(135deg,#160c1e,#fc4212 65%,#fff2bb)"
      lightFallback="linear-gradient(135deg,#fdebcf,#e65f21 65%,#9e1533)"
    />
  );
});
