import { memo } from "react";

import { Card } from "@/hangry/components/card";
const seed = [
  {
    version: "v2.3",
    title: "Shared collections",
    date: "March 18",
    changes: ["Invite editors by email.", "Restore a collection from the archive."],
  },
  {
    version: "v2.2",
    title: "Faster search",
    date: "March 2",
    changes: ["Filter results by owner and file type."],
  },
  {
    version: "v2.1",
    title: "Mobile updates",
    date: "February 10",
    changes: ["Improved touch targets in the sidebar."],
  },
];
export const Changelog = memo(function Changelog({
  releases = seed,
}: Readonly<{ releases?: typeof seed }>) {
  return (
    <Card className="max-w-2xl">
      <h2 className="typography-section-title">Release notes</h2>
      {releases.map((r, i) => (
        <details key={r.version} open={i === 0} className="border-t border-border pt-4">
          <summary className="cursor-pointer font-medium">
            <span className="mr-3 font-mono text-sm text-muted-foreground">{r.version}</span>
            {r.title}
          </summary>
          <p className="typography-caption mt-3">{r.date}</p>
          <ul className="mt-3 list-disc pl-5">
            {r.changes.map((c) => (
              <li key={c} className="typography-body">
                {c}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </Card>
  );
});
