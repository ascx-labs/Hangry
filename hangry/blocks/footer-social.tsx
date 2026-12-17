"use client";
import { memo } from "react";
import { GitHubDark, Bluesky, LinkedIn, Discord } from "@ridemountainpig/svgl-react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
const networks = [
  { name: "GitHub", Icon: GitHubDark, url: "https://github.com/razeevascx" },
  { name: "Bluesky", Icon: Bluesky, url: "https://bsky.app" },
  { name: "LinkedIn", Icon: LinkedIn, url: "https://www.linkedin.com" },
  { name: "Discord", Icon: Discord, url: "https://discord.com" },
];
export const SocialFooter = memo(function SocialFooter({
  brand = "Hangry UI",
  profiles,
}: Readonly<{ brand?: string; profiles?: Record<string, string> }>) {
  const reduced = useReducedMotion();
  return (
    <footer className="grid min-w-0 gap-3 w-full border-t py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <span className="typography-caption">Find us online</span>
      </div>
      <div className="flex flex-wrap gap-3">
        {networks.map(({ name, Icon, url }) => (
          <motion.a
            key={name}
            href={profiles?.[name] ?? url}
            whileHover={reduced ? undefined : { y: -4 }}
            whileFocus={reduced ? undefined : { y: -4 }}
            className="flex flex-1 items-center justify-center gap-3 rounded-xl border bg-card p-5 font-medium"
          >
            <Icon
              className={name === "GitHub" ? "invert dark:invert-0" : ""}
              width={24}
              height={24}
            />
            {name}
          </motion.a>
        ))}
      </div>
    </footer>
  );
});
