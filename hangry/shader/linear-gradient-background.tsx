import { memo, type ComponentProps } from "react";
import { cn } from "cn";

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
        "hangry-background relative isolate min-h-96 overflow-hidden border border-border [--terrace-a:#f4f7ff] [--terrace-b:#6b8cff] [--terrace-c:#1a2f8f] [--terrace-glow:#ffffff] dark:[--terrace-a:#243fbf] dark:[--terrace-b:#4169e1] dark:[--terrace-c:#d6e2ff] dark:[--terrace-glow:#9bb4ff] bg-[radial-gradient(ellipse_at_50%_0%,var(--terrace-glow),transparent_58%),linear-gradient(165deg,var(--terrace-a),var(--terrace-b)_46%,var(--terrace-c))]",
        className,
      )}
    >
      {children}
    </div>
  );
});
