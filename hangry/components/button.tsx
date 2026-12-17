import { memo, type ComponentProps, type ElementType } from "react";

type ButtonProps = {
  size?: "default" | "compact" | "icon";
  variant?: "primary" | "secondary" | "ghost" | "destructive" | "outline";
} & (
  | (ComponentProps<"button"> & { href?: never })
  | (ComponentProps<"a"> & { href: string; linkComponent?: ElementType; prefetch?: boolean | null })
);

export function buttonClassName(
  variant: ButtonProps["variant"] = "primary",
  className = "",
  size: ButtonProps["size"] = "default",
) {
  const sizing = {
    default: "min-h-11 px-5 py-2",
    compact: "min-h-9 px-3 py-1",
    icon: "size-11 p-0",
  };
  const styles = {
    primary: "[--button-color:var(--primary)] text-primary-foreground",
    secondary: "[--button-color:var(--secondary)] text-secondary-foreground",
    ghost: "bg-transparent text-foreground hover:bg-muted",
    destructive: "[--button-color:var(--destructive)] text-destructive-foreground",
    outline:
      "[--button-color:var(--background)] [--button-top:var(--background)] [--button-bottom:var(--muted)] [--button-stroke-top:var(--border)] [--button-stroke-bottom:color-mix(in_srgb,var(--foreground)_25%,var(--border))] text-foreground hover:[--button-top:var(--muted)]",
  };
  const surface =
    variant === "ghost"
      ? ""
      : "border border-transparent [background:linear-gradient(to_bottom,var(--button-top,color-mix(in_srgb,var(--button-color)_88%,white)),var(--button-bottom,var(--button-color)))_padding-box,linear-gradient(to_bottom,var(--button-stroke-top,color-mix(in_srgb,var(--button-color)_65%,white)),var(--button-stroke-bottom,color-mix(in_srgb,var(--button-color)_65%,black)))_border-box] shadow-[0_1px_2px_rgb(0_0_0/0.12),0_4px_8px_-2px_rgb(0_0_0/0.18)] hover:[--button-top:color-mix(in_srgb,var(--button-color)_78%,white)]";
  return `inline-flex ${sizing[size]} items-center justify-center gap-2 rounded-lg text-sm font-semibold  transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 ${surface} ${styles[variant] ?? styles.primary} ${className}`;
}

export const Button = memo(function Button({
  children = "Get started",
  variant = "primary",
  className = "",
  size,
  ...props
}: ButtonProps = {}) {
  const classes = buttonClassName(variant, className, size);

  if (props.href !== undefined) {
    const { linkComponent: Link, prefetch, ...anchor } = props;
    if (Link)
      return (
        <Link className={classes} {...anchor} prefetch={prefetch}>
          {children}
        </Link>
      );
    return (
      <a className={classes} {...anchor}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
});
