"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const seed = [
  ["2025", "Studio lead", "Directed a redesign of the Atlas storefront and checkout."],
  ["2022", "Designer", "Created a shared design system for Field Notes."],
  ["2020", "Intern", "Illustrated onboarding for a mobile journal."],
];
export const InteractiveResume = memo(function InteractiveResume({
  name = "Mira Lee",
  roles = seed,
}: Readonly<{ name?: string; roles?: string[][] }>) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Interactive Resume</h2>
        <p className="typography-body">{name} · Product designer</p>
        {roles.map(([year, role, summary], i) => (
          <section key={year} className="grid gap-2 border-l pl-4">
            <Button
              variant={index === i ? "secondary" : "ghost"}
              className="justify-start"
              aria-expanded={index === i}
              onClick={() => setIndex(index === i ? -1 : i)}
            >
              {year} · {role}
            </Button>
            {index === i && (
              <motion.p
                initial={{ opacity: reduced ? 1 : 0 }}
                animate={{ opacity: 1 }}
                className="typography-body"
              >
                {summary}
              </motion.p>
            )}
          </section>
        ))}
      </div>
    </Card>
  );
});
