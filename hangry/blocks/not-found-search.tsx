"use client";
import { memo, useState } from "react";

import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";

export const Search404 = memo(function Search404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const [query, setQuery] = useState("");
  const results = ["Components", "Blocks", "Templates"].filter((x) =>
    x.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <div className="grid min-w-0 gap-3 w-full max-w-md">
        <strong className="text-7xl tracking-tight">404</strong>
        <Input
          type="search"
          aria-label="Find a destination"
          placeholder="Search pages…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex flex-wrap justify-center gap-2">
          {results.map((page) => (
            <Button key={page} variant="outline" size="compact" href={"/" + page.toLowerCase()}>
              {page}
            </Button>
          ))}
          {results.length === 0 && <output>No pages match</output>}
        </div>
      </div>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">Try another destination or return home.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
