"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
const seed = [
  {
    title: "Product designer",
    team: "Design",
    location: "Remote",
    description: "Design collaboration tools for creative teams.",
  },
  {
    title: "Frontend engineer",
    team: "Engineering",
    location: "London",
    description: "Build and test our component library.",
  },
  {
    title: "Platform engineer",
    team: "Engineering",
    location: "Remote",
    description: "Maintain the services behind real-time editing.",
  },
];
export const CareersListing = memo(function CareersListing({
  roles = seed,
  email = "jobs@example.com",
}: Readonly<{ roles?: typeof seed; email?: string }>) {
  const [department, setDepartment] = useState("All");
  return (
    <section className="grid w-full max-w-3xl gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Open positions</h2>
        <div className="w-full max-w-56">
          <Select
            label="Team"
            value={department}
            onValueChange={(v) => {
              if (v) setDepartment(v);
            }}
            options={["All", ...new Set(roles.map((r) => r.team))].map((value) => ({
              label: value,
              value,
            }))}
          />
        </div>
      </header>
      {roles
        .filter((r) => department === "All" || r.team === department)
        .map((r) => (
          <details className="rounded-xl border border-border bg-card p-5" key={r.title}>
            <summary className="cursor-pointer font-medium">
              {r.title}
              <span className="mt-1 block typography-caption">
                {r.team} · {r.location}
              </span>
            </summary>
            <p className="my-4 typography-body">{r.description}</p>
            <Button href={"mailto:" + email + "?subject=" + encodeURIComponent(r.title)}>
              Apply by email
            </Button>
          </details>
        ))}
    </section>
  );
});
