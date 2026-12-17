"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";
const team = [
  { name: "Ari Kim", role: "Design", bio: "Leads our product design work in Seoul." },
  {
    name: "Will Shah",
    role: "Engineering",
    bio: "Builds interfaces and maintains our design system.",
  },
  { name: "Ana Mora", role: "Design", bio: "Directs our photography and editorial projects." },
  { name: "Alex Reed", role: "Engineering", bio: "Works on collaboration and offline editing." },
];
export const TeamShowcase = memo(function TeamShowcase({
  people = team,
}: Readonly<{ people?: typeof team }>) {
  const [role, setRole] = useState("All");
  return (
    <section className="@container grid w-full gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Meet the studio</h2>
        <div className="flex flex-wrap gap-1">
          {["All", ...new Set(people.map((p) => p.role))].map((r) => (
            <Button
              key={r}
              size="compact"
              variant={role === r ? "primary" : "ghost"}
              onClick={() => setRole(r)}
            >
              {r}
            </Button>
          ))}
        </div>
      </header>
      <div className="grid gap-3 @sm:grid-cols-2 @3xl:grid-cols-4">
        {people
          .filter((p) => role === "All" || role === p.role)
          .map((p) => (
            <Card key={p.name} size="sm">
              <Avatar name={p.name} size={56} className="rounded-2xl" />
              <div>
                <h3 className="typography-subsection-title">{p.name}</h3>
                <p className="typography-caption">{p.role}</p>
              </div>
              <details>
                <summary className="cursor-pointer text-sm">About</summary>
                <p className="typography-body mt-2">{p.bio}</p>
              </details>
            </Card>
          ))}
      </div>
    </section>
  );
});
