import { memo, type ComponentProps } from "react";

type StatsProps = Omit<ComponentProps<"section">, "title"> & {
  title: string;
  description?: string;
  stats: readonly { id: string; label: string; value: string; detail?: string }[];
};

export const Stats = memo(function Stats({
  title,
  description,
  stats,
  className = "",
  ...props
}: StatsProps) {
  return (
    <section {...props} className={`@container w-full ${className}`}>
      <h2 className="typography-section-title">{title}</h2>
      {description ? <p className="mt-2 max-w-2xl typography-body">{description}</p> : null}
      <dl className="mt-6 grid gap-px overflow-hidden rounded-md border border-border bg-border @xl:grid-cols-2 @3xl:grid-cols-3">
        {stats.map(({ id, label, value, detail }) => (
          <div key={id} className="min-w-0 bg-card p-5 @lg:p-6">
            <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
            <dd className="mt-2 font-mono text-3xl font-semibold tracking-tight wrap-anywhere text-foreground">
              {value}
              {detail ? <span className="mt-2 block font-sans typography-body">{detail}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
});
