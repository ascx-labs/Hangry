import { memo, type ComponentProps, type ReactNode } from "react";
import { Card, CardDescription } from "@/hangry/components/card";

type FeatureGridProps = Omit<ComponentProps<"section">, "title"> & {
  title: string;
  description?: string;
  features: readonly {
    id: string;
    title: string;
    description: string;
    icon?: ReactNode;
  }[];
};

export const FeatureGrid = memo(function FeatureGrid({
  title,
  description,
  features,
  className = "",
  ...props
}: FeatureGridProps) {
  return (
    <section {...props} className={`@container w-full ${className}`}>
      <h2 className="typography-section-title">{title}</h2>
      {description && <p className="mt-2 max-w-2xl typography-body">{description}</p>}
      <ul className="mt-6 grid gap-3 @xl:grid-cols-2 @3xl:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.id} className="min-w-0">
            <Card className="h-full max-w-none gap-3 rounded-md">
              {feature.icon && (
                <div
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-md bg-muted text-foreground"
                >
                  {feature.icon}
                </div>
              )}
              <h3 className="typography-subsection-title">{feature.title}</h3>
              <CardDescription>{feature.description}</CardDescription>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
});
