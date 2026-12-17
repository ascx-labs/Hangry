import { memo } from "react";
import type { ReactNode } from "react";
import { Linear, Notion, Slack, Figma, Dropbox } from "@ridemountainpig/svgl-react";
const brands = [
  { name: "Linear", mark: <Linear className="size-7" /> },
  { name: "Notion", mark: <Notion className="size-7" /> },
  { name: "Slack", mark: <Slack className="size-7" /> },
  { name: "Figma", mark: <Figma className="size-7" /> },
  { name: "Dropbox", mark: <Dropbox className="size-7" /> },
];
export const LogoCloud = memo(function LogoCloud({
  title = "Tools for the modern workspace",
  logos = brands,
}: { title?: string; logos?: readonly { name: string; mark: ReactNode }[] } = {}) {
  return (
    <section className="w-full py-10 text-center">
      <p className="typography-body">{title}</p>
      <ul className="mt-7 flex flex-wrap items-center justify-evenly gap-8 border-y border-border py-8">
        {logos.map((l) => (
          <li key={l.name} className="flex items-center gap-2 font-semibold tracking-tight">
            <span aria-hidden="true">{l.mark}</span>
            {l.name}
          </li>
        ))}
      </ul>
    </section>
  );
});
