import { memo, type ComponentProps } from "react";
import { Button } from "@/hangry/components/button";

type ActionLink = { href: string; label: string };

type CallToActionProps = Omit<ComponentProps<"section">, "title"> & {
  title: string;
  description: string;
  primaryAction: ActionLink;
  secondaryAction?: ActionLink;
};

export const CallToAction = memo(function CallToAction({
  title,
  description,
  primaryAction,
  secondaryAction,
  className = "",
  children,
  ...props
}: CallToActionProps) {
  return (
    <section {...props} className={`@container w-full ${className}`}>
      <div className="flex flex-col gap-6 rounded-md border border-border bg-card p-6 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:p-10">
        <div className="max-w-lg">
          <h2 className="typography-section-title">{title}</h2>
          <p className="mt-2 typography-body">{description}</p>
          {children}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={primaryAction.href}>{primaryAction.label}</Button>
          {secondaryAction && (
            <Button variant="outline" href={secondaryAction.href}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
});
