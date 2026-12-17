import { memo, type ComponentProps } from "react";
import { cn } from "cn";

const backgroundClass = "hangry-background";
export type LinearGradientBackgroundProps = ComponentProps<"div">;

export const LinearGradientBackground = memo(function LinearGradientBackground({
  className,
  children,
  ...props
}: LinearGradientBackgroundProps = {}) {
  return (
    <div
      {...props}
      data-slot="linear-gradient-background"
      className={cn(
        backgroundClass,
        "relative isolate min-h-96 overflow-hidden border border-border bg-[radial-gradient(ellipse_at_50%_0%,var(--gradient-glow),transparent_58%),linear-gradient(165deg,var(--gradient-a),var(--gradient-b)_46%,var(--gradient-c))]",
        className,
      )}
    >
      {children}
    </div>
  );
});
