"use client";
import Link from "next/link";
import { memo, useState } from "react";
import { GitHubDark } from "@ridemountainpig/svgl-react";
import { Select } from "@/hangry/components/select";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { SiteWordmark } from "./site-wordmark.shared";
import { Sun, Moon } from "lucide-react";

export const DocumentationNavbar = memo(function DocumentationNavbar({
  brand = "Hangry UI",
  github = "https://github.com/razeevascx/uilib",
}: Readonly<{ brand?: string; github?: string }>) {
  const [version, setVersion] = useState("v2");
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("dark");
  const results = (
    version === "v2" ? ["button", "card", "tree-select", "tour"] : ["button", "card"]
  ).filter((x) => x.includes(query.toLowerCase()));
  return (
    <nav
      aria-label="Documentation"
      className={
        "grid w-full min-w-0 gap-3 rounded-xl border p-4 " +
        (theme === "dark" ? "bg-zinc-950 text-white" : "bg-white text-zinc-950")
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} tone={theme === "dark" ? "dark" : "light"} />
        <div className="w-28">
          <Select
            label="Version"
            value={version}
            options={["v1", "v2"].map((value) => ({ value, label: value }))}
            onValueChange={(v) => {
              if (v) setVersion(v);
            }}
          />
        </div>
        <Input
          className="min-w-0 flex-1 basis-40 bg-transparent! text-inherit!"
          aria-label="Search documentation"
          placeholder="Find a guide…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <a href={github} aria-label="GitHub">
          <GitHubDark className={theme === "dark" ? "size-6" : "size-6 invert"} />
        </a>
        <Button
          size="icon"
          variant="ghost"
          className="hover:text-foreground"
          aria-label="Toggle navigation theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </Button>
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        {results.map((name) => (
          <Link key={name} href={"/components/" + name}>
            {name}
          </Link>
        ))}
        {results.length === 0 && <output>No guides found</output>}
      </div>
    </nav>
  );
});
