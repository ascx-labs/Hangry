import { memo } from "react";
import { WordmarkShader, type WordmarkSourceProps } from "./wordmark-shader.shared";
import shader from "./ripple-typography.wgsl";

export const RippleTypography = memo(function RippleTypography(props: WordmarkSourceProps = {}) {
  return (
    <WordmarkShader
      src="/shader-art/tide.svg"
      alt="Tide"
      {...props}
      label="ripple-typography"
      shader={shader}
      distort
    />
  );
});
