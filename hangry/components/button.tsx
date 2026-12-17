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
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-sm",
    ghost: "bg-transparent text-foreground hover:bg-muted",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm",
    outline: "border border-input bg-background text-foreground hover:bg-muted shadow-xs",
  };
  return `inline-flex ${sizing[size]} items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 ${styles[variant] ?? styles.primary} ${className}`;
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
