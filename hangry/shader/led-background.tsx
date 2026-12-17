import shader from "@/hangry/shader/led-background.wgsl";
import { memo } from "react";
import {
  LightBackground,
  type LightBackgroundProps,
} from "@/hangry/shader/light-background.shared";

export type LedBackgroundProps = LightBackgroundProps;

export const LedBackground = memo(function LedBackground(props: LedBackgroundProps = {}) {
  return <LightBackground {...props} shader={shader} variant="led" />;
});
