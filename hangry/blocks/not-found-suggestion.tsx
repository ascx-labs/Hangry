import { memo } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { ArrowRight } from "lucide-react";
function distance(a: string, b: string) {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row.push(
        Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + Number(a[i - 1] !== b[j - 1])),
      );
    }
    previous = row;
  }
  return previous[b.length];
}
export const SuggestedRoute404 = memo(function SuggestedRoute404({
  path = "/componnets",
  routes = ["/components", "/blocks", "/templates"],
  homeHref = "/",
}: Readonly<{ path?: string; routes?: string[]; homeHref?: string }>) {
  const target = path.toLowerCase().slice(0, 128);
  const candidates = routes
    .filter(
      (route) =>
        route.startsWith("/") &&
        !route.startsWith("//") &&
        !route.includes(String.fromCharCode(92)) &&
        route !== path &&
        route.length <= 128,
    )
    .map((route) => ({ route, score: distance(target, route.toLowerCase()) }));
  candidates.sort((a, b) => a.score - b.score);
  const nearest = candidates[0];
  const match = nearest && nearest.score <= Math.max(2, target.length / 4) ? nearest.route : null;
  return (
    <section className="grid min-w-0 gap-3 w-full max-w-lg justify-items-center py-6 text-center">
      <strong className="text-7xl font-bold tracking-tight">404</strong>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body break-all">
        We couldn’t find <code>{path}</code>.
      </p>
      {match ? (
        <Card className="max-w-none">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="typography-caption">Did you mean this page?</span>
            <Button href={match}>
              {match}
              <ArrowRight size={16} />
            </Button>
          </div>
        </Card>
      ) : null}
      <Button variant="outline" href={homeHref}>
        Back home
      </Button>
    </section>
  );
});
