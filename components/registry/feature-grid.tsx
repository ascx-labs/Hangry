import { memo } from "react";
import { Card, CardTitle, CardDescription } from "@/hangry/components/card";

export const FeatureGrid = memo(function FeatureGrid() {
  return (
    <div className="grid w-full gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-6">
      {["horizon", "dither", "ascii", "mesh-gradient", "light-ray"].map((name, i) => (
        <Card
          key={name}
          size="flush"
          as="a"
          href={"/shader/" + name + "-background"}
          className={
            i < 3
              ? "focus-visible:-outline-offset-2 md:col-span-2"
              : "focus-visible:-outline-offset-2 md:col-span-3"
          }
        >
          <div
            className="relative isolate h-32 bg-muted"
            style={{
              backgroundImage: "url(/previews/" + name + "-background.png)",
              backgroundSize: "cover",
            }}
          />
          <div className="p-4">
            <CardTitle className="capitalize">{name.replace("-", " ")}</CardTitle>
            <CardDescription>View background</CardDescription>
          </div>
        </Card>
      ))}
    </div>
  );
});
