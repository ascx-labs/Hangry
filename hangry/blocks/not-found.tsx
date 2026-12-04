import { memo, type ComponentProps } from "react";
import { Button } from "@/hangry/components/button";

export type NotFoundProps = ComponentProps<"section"> & {
  title?: string;
  description?: string;
  homeHref?: string;
  homeLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export const NotFound = memo(function NotFound({
  title = "This page took a wrong turn.",
  description = "The page you’re looking for may have moved, or the link might be a little off. Let’s get you somewhere familiar.",
  homeHref = "/",
  homeLabel = "Back to home",
  secondaryHref,
  secondaryLabel = "Contact support",
  className = "",
  ...props
}: NotFoundProps = {}) {
  return (
    <section
      {...props}
      className={`@container w-full min-w-0 overflow-hidden text-foreground ${className}`}
    >
      <div className="px-4 py-8 @lg:px-6 @lg:py-16 @2xl:px-12 @2xl:py-24">
        <div aria-hidden="true" className="mb-5 text-center @lg:mb-8">
          <span className="select-none font-mono text-[clamp(3rem,18cqw,10rem)] leading-none font-semibold tracking-tighter text-foreground">
            404<span className="text-emerald-700 dark:text-emerald-500">.</span>
          </span>
        </div>
        <div className="mx-auto max-w-lg text-center">
          <p className="mb-4 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            404 / Page not found
          </p>
          <h2 className="typography-section-title">{title}</h2>
          <p className="mt-4 typography-body">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Button href={homeHref}>{homeLabel}</Button>
            {secondaryHref && (
              <Button href={secondaryHref} variant="ghost">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});
