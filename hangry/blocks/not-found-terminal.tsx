import { memo, useId, type ComponentProps } from "react";
import { Button } from "@/hangry/components/button";

export type NotFoundTerminalProps = ComponentProps<"section"> & {
  title?: string;
  description?: string;
  homeHref?: string;
  homeLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export const NotFoundTerminal = memo(function NotFoundTerminal({
  title = "No route found.",
  description = "The address may be outdated, or the page may have moved. Head home and try another route.",
  homeHref = "/",
  homeLabel = "Back to home",
  secondaryHref,
  secondaryLabel = "Contact support",
  className = "",
  ...props
}: NotFoundTerminalProps = {}) {
  const headingId = useId();

  return (
    <section
      {...props}
      aria-labelledby={props["aria-labelledby"] ?? headingId}
      className={`@container w-full min-w-0 px-4 py-10 text-foreground sm:px-6 ${className}`}
    >
      <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-border bg-card">
        <div
          aria-hidden="true"
          className="flex items-center gap-2 border-b border-border px-5 py-3"
        >
          <span className="size-2.5 rounded-full bg-rose-500" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-500" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">route-inspector</span>
        </div>

        <div className="grid gap-8 p-5 sm:p-8 @lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @lg:items-center @lg:gap-12 @lg:p-12">
          <div
            aria-hidden="true"
            className="rounded-lg border border-border bg-background p-5 font-mono sm:p-7"
          >
            <p className="text-sm text-muted-foreground">$ route inspect</p>
            <div className="mt-5 border-b border-border pb-5">
              <p className="text-[clamp(4rem,14cqw,8rem)] leading-[0.8] font-semibold tracking-tighter">
                404
              </p>
              <p className="mt-4 text-xs tracking-widest text-rose-500 uppercase">
                route not found
              </p>
            </div>
            <div className="mt-5 grid gap-2 text-xs text-muted-foreground">
              <p>PATH_STATUS=404</p>
              <p>ROUTE_MATCH=false</p>
            </div>
          </div>

          <div className="min-w-0">
            <p className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              System message / 404
            </p>
            <h1 id={headingId} className="typography-page-title">
              {title}
            </h1>
            <p className="mt-4 typography-body">{description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={homeHref}>{homeLabel}</Button>
              {secondaryHref && (
                <Button href={secondaryHref} variant="secondary">
                  {secondaryLabel}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
