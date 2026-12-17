"use client";

import { trackAction } from "@/lib/analytics-consent";

import { memo, useEffect, useRef, useState } from "react";
import { Play, Plus, Square, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/hangry/components/tabs";
import { Combobox } from "@/hangry/components/combobox";
import { CodeBlock } from "@/hangry/components/code-block";
import { Select } from "@/hangry/components/select";
import sounds from "../sounds.json";
import { bySlug, usePlayer, type Step } from "./player";

const names = sounds.map((sound) => sound.name).sort((a, b) => a.localeCompare(b));
const byName = new Map(sounds.map((sound) => [sound.name, sound.slug]));
const modes = ["Sequence", "Compare", "Themes", "Install"];
const events = ["Hover", "Click", "Success", "Error"];
const themes = [
  { name: "Minimal", items: ["feather", "felt", "pinpoint", "quiet-low"] },
  { name: "Mechanical", items: ["knob-detent", "lever-switch", "deadbolt", "ratchet"] },
  { name: "Glass", items: ["crystal-touch", "glass-clink", "shimmer", "glass-ripple"] },
  { name: "Developer", items: ["hover", "terminal-input", "build-passed", "compile-error"] },
  { name: "Arcade", items: ["pixel-blip", "retro-arcade", "level-up", "game-over"] },
  { name: "Nature", items: ["raindrops", "bamboo", "brook-bubbles", "pebbles"] },
];

type PickerProps = { label: string; slug: string; change: (slug: string) => void };
const Picker = memo(function Picker({ label, slug, change }: Readonly<PickerProps>) {
  return (
    <Combobox
      label={label}
      options={names}
      defaultValue={bySlug.get(slug)?.name}
      onValueChange={(name) => {
        const value = name && byName.get(name);
        if (value) change(value);
      }}
    />
  );
});

type Play = (slug: string) => void;
const Listen = memo(function Listen({ slug, play }: Readonly<{ slug: string; play: Play }>) {
  return (
    <Button
      type="button"
      size="icon-lg"
      variant="outline"
      aria-label={`Play ${bySlug.get(slug)?.name}`}
      onClick={() => play(slug)}
    >
      <Play />
    </Button>
  );
});

type Row = Step & { id: number };
const Sequence = memo(function Sequence({
  rows,
  change,
  play,
  run,
}: Readonly<{
  rows: Row[];
  change: (rows: Row[]) => void;
  play: Play;
  run: (steps: Step[]) => void;
}>) {
  const counter = useRef(Math.max(...rows.map((row) => row.id)) + 1);
  function update(id: number, patch: Partial<Step>) {
    change(rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }
  return (
    <>
      <h2 className="typography-section-title">Sound sequence</h2>
      <p className="typography-body">
        Set the delay before each sound starts, measured from the start of the previous sound.
      </p>
      <ol className="space-y-4">
        {rows.map(({ id, slug, delay }, index) => (
          <li
            className="grid grid-cols-[1fr_auto_auto] items-end gap-3 sm:grid-cols-[1fr_8rem_auto_auto]"
            key={id}
          >
            <div className="col-span-3 min-w-0 sm:col-span-1">
              <Picker
                label={`Sound ${index + 1}`}
                slug={slug}
                change={(value) => update(id, { slug: value })}
              />
            </div>
            <label className="grid gap-2 text-sm font-medium">
              Delay (ms)
              <input
                className="h-12 w-full rounded-xl border border-input bg-card px-3"
                type="number"
                min={0}
                max={60000}
                value={delay}
                onChange={(event) =>
                  update(id, { delay: Math.min(60000, Math.max(0, Number(event.target.value))) })
                }
              />
            </label>
            <div className="pb-2">
              <Listen play={play} slug={slug} />
            </div>
            <Button
              className="mb-2"
              size="icon-lg"
              variant="ghost"
              aria-label={`Remove sound ${index + 1}`}
              disabled={rows.length === 1}
              onClick={() => change(rows.filter((row) => row.id !== id))}
            >
              <X />
            </Button>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-3">
        <Button
          size="lg"
          variant="outline"
          onClick={() => change([...rows, { id: counter.current++, slug: "soft-tap", delay: 250 }])}
        >
          <Plus />
          Add step
        </Button>
        <Button size="lg" onClick={() => run(rows)}>
          <Play />
          Play sequence
        </Button>
      </div>
    </>
  );
});

type Choices = { items: string[]; change: (items: string[]) => void; play: Play };
const Compare = memo(function Compare({ items, change, play }: Readonly<Choices>) {
  return (
    <>
      <h2 className="typography-section-title">A/B comparison</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((slug, index) => {
          const label = index === 0 ? "A" : "B";
          const sound = bySlug.get(slug)!;
          return (
            <div key={label} className="grid min-w-0 gap-4">
              <Picker
                label={`Sound ${label}`}
                slug={slug}
                change={(value) => change(items.with(index, value))}
              />
              <button
                type="button"
                onClick={() => play(slug)}
                className="grid min-h-32 place-items-center rounded-xl border border-border p-4 hover:bg-muted"
              >
                <svg className="w-full max-w-72" viewBox="0 0 192 44" aria-hidden="true">
                  <path
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    d={sound.peaks.map((h, i) => `M${4 * i + 2} ${22 - h / 2}v${h}`).join(" ")}
                  />
                </svg>
                <span className="text-sm">
                  Play {label} · {sound.ms} ms
                </span>
              </button>
              <p className="typography-body">{sound.description}</p>
            </div>
          );
        })}
      </div>
    </>
  );
});

const Themes = memo(function Themes({ items, change, play }: Readonly<Choices>) {
  const theme = themes.find((t) => t.items.every((slug, i) => slug === items[i]));
  const [message, setMessage] = useState("");
  function test(index: number) {
    play(items[index]);
    setMessage(`${events[index]} · ${bySlug.get(items[index])?.name}`);
  }
  const code = items
    .map((slug, i) => `import { playSound as on${events[i]} } from "@/lib/sounds/${slug}";`)
    .join("\n");
  return (
    <>
      <h2 className="typography-section-title">Interaction mapping</h2>
      <Select
        label="Sound theme"
        placeholder="Custom"
        options={themes.map((t) => ({ label: t.name, value: t.name }))}
        value={theme?.name ?? ""}
        onValueChange={(name) => {
          const preset = themes.find((t) => t.name === name);
          if (preset) change(preset.items);
        }}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {events.map((label, i) => (
          <div key={label} className="flex min-w-0 items-end gap-2">
            <div className="min-w-0 flex-1">
              <Picker
                key={items[i]}
                label={label}
                slug={items[i]}
                change={(value) => change(items.with(i, value))}
              />
            </div>
            <div className="pb-2">
              <Listen slug={items[i]} play={play} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="lg" onMouseEnter={() => test(0)} onClick={() => test(1)}>
          Hover or click
        </Button>
        <Button size="lg" variant="outline" onClick={() => test(2)}>
          Test success
        </Button>
        <Button size="lg" variant="outline" onClick={() => test(3)}>
          Test error
        </Button>
        <output className="text-sm text-muted-foreground">{message}</output>
      </div>
      <CodeBlock
        language="tsx"
        code={`"use client";

import { trackAction } from "@/lib/analytics-consent";

${code}

export function Action({ save }: Readonly<{ save: () => Promise<void> }>) {
  async function submit() {
    onClick();
    try {
      await save();
      onSuccess();
    } catch {
      onError();
    }
  }
  return <button type="button" onMouseEnter={onHover} onClick={submit}>Save</button>;
}`}
      />
    </>
  );
});

const Installer = memo(function Installer({ items, change, play }: Readonly<Choices>) {
  const [query, setQuery] = useState("");
  const matches = sounds.filter((s) =>
    `${s.name} ${s.group}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    if (!query.trim()) return;
    const timer = setTimeout(() => {
      trackAction("search_performed", { results: matches.length });
      if (!matches.length) trackAction("search_no_results");
    }, 500);
    return () => clearTimeout(timer);
  }, [query, matches.length]);
  const sources = items.map((slug) => `https://ui.razeev.com/r/sound/${slug}.json`).join(" ");
  const install = `shadcn@latest add ${sources}`;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="typography-section-title">Custom installation</h2>
        <Button variant="outline" size="lg" disabled={!items.length} onClick={() => change([])}>
          Clear selection
        </Button>
      </div>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Filter sounds"
        placeholder="Search by sound or collection"
        className="h-11 w-full rounded-xl border border-input bg-background px-3"
      />
      <div className="max-h-72 overflow-auto rounded-xl border border-border">
        {matches.map((sound) => (
          <div
            key={sound.slug}
            className="flex items-center gap-3 border-b border-border px-4 py-2 last:border-b-0"
          >
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={items.includes(sound.slug)}
                onChange={(e) =>
                  change(
                    e.target.checked
                      ? [...items, sound.slug]
                      : items.filter((x) => x !== sound.slug),
                  )
                }
              />
              <span>
                {sound.name}
                <span className="block text-xs text-muted-foreground">{sound.group}</span>
              </span>
            </label>
            <Listen slug={sound.slug} play={play} />
          </div>
        ))}
        {!matches.length ? <p className="p-4 typography-body">No matches.</p> : null}
      </div>
      <output className="text-sm">{items.length} selected</output>
      {items.length ? (
        <CodeBlock
          commands={{
            bun: `bunx ${install}`,
            npm: `npx ${install}`,
            pnpm: `pnpm dlx ${install}`,
            yarn: `yarn dlx ${install}`,
          }}
        />
      ) : null}
    </>
  );
});

const Studio = memo(function Studio() {
  const [mode, setMode] = useState("Sequence");
  const [rows, setRows] = useState<Row[]>([
    { id: 1, slug: "soft-tap", delay: 0 },
    { id: 2, slug: "glass-clink", delay: 180 },
    { id: 3, slug: "shimmer", delay: 280 },
  ]);
  const [pair, setPair] = useState(["blue-switch", "brown-switch"]);
  const [mapping, setMapping] = useState(themes[0].items);
  const [selection, setSelection] = useState<string[]>([]);
  const { play, stop, run, playing } = usePlayer();
  function addSelection() {
    const current =
      { Sequence: rows.map((row) => row.slug), Compare: pair, Themes: mapping }[mode] ?? [];
    setSelection([...new Set([...selection, ...current])]);
    stop();
    setMode("Install");
  }
  return (
    <Tabs
      value={mode}
      onValueChange={(value) => {
        stop();
        setMode(value);
      }}
      className="mt-8 gap-5"
    >
      <TabsList aria-label="Sound studio" className="h-auto max-w-full flex-wrap">
        {modes.map((title) => (
          <TabsTrigger key={title} value={title}>
            {title}
          </TabsTrigger>
        ))}
      </TabsList>
      <Card className="gap-5 p-4 sm:p-6">
        {modes.map((title) => (
          <TabsContent className="space-y-5 text-foreground" key={title} value={title}>
            {title === mode && (
              <>
                {mode === "Sequence" && (
                  <Sequence rows={rows} change={setRows} run={run} play={play} />
                )}
                {mode === "Compare" && <Compare items={pair} change={setPair} play={play} />}
                {mode === "Themes" && <Themes items={mapping} change={setMapping} play={play} />}
                {mode === "Install" && (
                  <Installer items={selection} change={setSelection} play={play} />
                )}
              </>
            )}
          </TabsContent>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <Button variant="outline" size="lg" disabled={!playing} onClick={stop}>
            <Square />
            Stop
          </Button>
          {mode !== "Install" && (
            <Button size="lg" onClick={addSelection}>
              Add to install
            </Button>
          )}
        </div>
      </Card>
    </Tabs>
  );
});
export default Studio;
