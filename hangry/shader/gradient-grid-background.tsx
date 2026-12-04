import { memo, type ComponentProps } from "react";
import { cn } from "cn";

export type GradientGridBackgroundProps = ComponentProps<"div">;

export const GradientGridBackground = memo(function GradientGridBackground({
  className,
  children,
  ...props
}: GradientGridBackgroundProps = {}) {
  return (
    <div
      {...props}
      data-slot="gradient-grid-background"
      className={cn(
        "relative isolate min-h-96 overflow-hidden border border-border [--terrace-a:#eef3ff] [--terrace-b:#8eabff] [--terrace-c:#2a4ad4] [--line:rgba(26,47,143,0.55)] dark:[--terrace-a:#1e3ad4] dark:[--terrace-b:#4169e1] dark:[--terrace-c:#a9c0ff] dark:[--line:rgba(238,243,255,0.62)] bg-[radial-gradient(ellipse_at_50%_18%,var(--terrace-c),transparent_62%),linear-gradient(180deg,var(--terrace-a),var(--terrace-b)_52%,var(--terrace-c))]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-size-[28px_28px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(16,28,84,0.22))] dark:bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(8,14,40,0.45))]"
      />
      {children}
    </div>
  );
});
