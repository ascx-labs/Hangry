"use client";

import { trackAction } from "@/lib/analytics-consent";

import { memo, useEffect, useRef, useState } from "react";
import { Bun, NPM, PnpmDark, V0Dark } from "@ridemountainpig/svgl-react";
import { Check, ChevronDown, Sparkles } from "lucide-react";
import { toast } from "@/hangry/components/toast";
import { Tooltip } from "@/hangry/components/tooltip";
import { Button } from "@/hangry/components/button";

const managers = {
  bun: { icon: Bun, prefix: "bunx" },
  npm: { icon: NPM, prefix: "npx" },
  pnpm: { icon: PnpmDark, prefix: "pnpm dlx" },
} as const;
type Manager = keyof typeof managers;

const actionHover =
  "relative isolate hover:bg-transparent! before:pointer-events-none before:absolute before:inset-0 before:-z-10 hover:before:bg-muted";

const InstallActions = memo(function InstallActions({ name }: { name: string }) {
  const [manager, setManager] = useState<Manager>("bun");
  const [copied, setCopied] = useState<string>();
  const [error, setError] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const Icon = managers[manager].icon;

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      trackAction(label === "AI prompt" ? "prompt_copied" : "install_command_copied", {
        item: name,
      });
      setCopied(label);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(undefined), 1200);
      setError(false);
      toast.success(`${label} copied`);
    } catch {
      setError(true);
      toast.error("Could not copy. Please try again.");
    }
  }

  const copyMessage = copied ? `${copied} copied.` : "";
  return (
    <fieldset
      className="flex shrink-0 items-center rounded-xl border border-border bg-card sm:ml-auto"

      aria-label="Install actions"
    >
      <Tooltip content="Open in v0" side="bottom">
        <Button
          variant="ghost"
          href={`https://v0.app/chat/api/open?url=https://ui.razeev.com/r/${name}.json`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open in v0"
          className={`size-9 min-h-9! shrink-0 rounded-none! p-0! before:rounded-l-[11px] ${actionHover}`}
        >
          <V0Dark className="size-5 invert dark:invert-0" aria-hidden="true" />
        </Button>
      </Tooltip>
      <Tooltip content="Copy AI installation prompt" side="bottom">
        <Button
          variant="ghost"
          className={`size-9 min-h-9! shrink-0 rounded-none! border-l border-border p-0! ${actionHover}`}
          aria-label="Copy AI installation prompt"
          onClick={() =>
            copy(
              `Add the ${name} component from Hangry UI to this project. Install it with the project's package manager using shadcn@latest add https://ui.razeev.com/r/${name}.json, then integrate it with the existing layout and styling.`,
              "AI prompt",
            )
          }
        >
          {copied === "AI prompt" ? (
            <Check className="size-5" aria-hidden="true" />
          ) : (
            <Sparkles className="size-5" aria-hidden="true" />
          )}
        </Button>
      </Tooltip>
      <Tooltip content={`Copy ${manager} install command`} side="bottom">
        <Button
          type="button"
          variant="ghost"
          aria-label={`Copy ${manager} installation command`}
          className={`size-9 min-h-9! shrink-0 rounded-none! border-l border-border p-0! ${actionHover}`}
          onClick={() =>
            copy(
              `${managers[manager].prefix} shadcn@latest add https://ui.razeev.com/r/${name}.json`,
              `${manager} install command`,
            )
          }
        >
          {copied === `${manager} install command` ? (
            <Check className="size-5" aria-hidden="true" />
          ) : (
            <Icon className="size-5" aria-hidden="true" />
          )}
        </Button>
      </Tooltip>
      <details ref={menuRef} className="group/package-manager relative border-l border-border">
        <summary
          aria-label={`Select package manager (current: ${manager})`}
          title="Select package manager"
          className={`flex h-9 w-8 cursor-pointer list-none items-center justify-center text-foreground before:rounded-r-[11px] focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden ${actionHover}`}
        >
          <ChevronDown
            className="size-3.5 group-open/package-manager:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="absolute top-full right-0 z-20 mt-1 min-w-32 rounded-md border border-border bg-popover p-2 text-popover-foreground shadow-lg">
          {(Object.entries(managers) as [Manager, (typeof managers)[Manager]][]).map(
            ([option, { icon: OptionIcon }]) => (
              <button
                key={option}
                type="button"
                aria-current={manager === option ? "true" : undefined}
                onClick={() => {
                  setManager(option);
                  if (menuRef.current) {
                    menuRef.current.open = false;
                    menuRef.current.querySelector("summary")?.focus();
                  }
                  void copy(
                    `${managers[option].prefix} shadcn@latest add https://ui.razeev.com/r/${name}.json`,
                    `${option} install command`,
                  );
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              >
                <OptionIcon className="size-4" aria-hidden="true" />
                {option}
              </button>
            ),
          )}
        </div>
      </details>
      <output className="sr-only">
        {error ? "Could not copy installation command. Please try again." : copyMessage}
      </output>
    </fieldset>
  );
});

export default InstallActions;
