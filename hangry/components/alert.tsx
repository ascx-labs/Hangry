import { memo, type ReactNode } from "react";
import { CircleAlert, Info } from "lucide-react";
import { cn } from "cn";

export const Alert = memo(function Alert({
  title,
  description,
  children,
  variant = "info",
  announce = false,
  className,
}: Readonly<{
  title: string;
  description?: string;
  children?: ReactNode;
  variant?: "info" | "error";
  announce?: boolean;
  className?: string;
}>) {
  const error = variant === "error";
  const Icon = error ? CircleAlert : Info;
  return (
    <div
      role={announce ? "alert" : undefined}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border bg-card p-5 text-card-foreground",
        error ? "border-destructive/50" : "border-border",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn("mt-1.5 size-5 shrink-0", error && "text-destructive")}
      />
      <div className="grid min-w-0 gap-2 wrap-anywhere">
        <h3 className="typography-section-title">{title}</h3>
        {description ? <p className="typography-body">{description}</p> : null}
        {children}
      </div>
    </div>
  );
});
