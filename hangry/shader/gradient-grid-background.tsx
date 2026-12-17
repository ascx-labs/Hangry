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
        "relative isolate min-h-96 overflow-hidden border border-border bg-[radial-gradient(ellipse_at_50%_18%,var(--grid-c),transparent_62%),linear-gradient(180deg,var(--grid-a),var(--grid-b)_52%,var(--grid-c))]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-size-[28px_28px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--grid-shade))] dark:bg-[radial-gradient(ellipse_at_center,transparent_28%,var(--grid-shade))]"
      />
      {children}
    </div>
  );
});
