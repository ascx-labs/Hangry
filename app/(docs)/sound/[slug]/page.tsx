import { packSlug } from "@/lib/sound-packs";
import PreviewNavigation, { PreviewControls } from "@/components/registry/preview-navigation";
import { DocsLayout } from "@/components/registry/docs-layout";
import InstallActions from "@/components/registry/install-actions";
import ComponentPreview from "@/components/registry/component-preview";
import SoundLibrary from "../sound-library";
import type { ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import InstallationMenu from "@/components/registry/installation-menu";
import { CodeBlock } from "@/hangry/components/code-block";
import DocsReveal from "@/components/registry/docs-reveal";
import { pageMetadata } from "@/lib/seo";
import sounds from "../sounds.json";

type Props = { readonly params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sounds.map(({ slug }) => ({ slug }));
}

function findSound(slug: string) {
  return sounds.find((sound) => sound.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata) {
  const sound = findSound((await params).slug);
  return pageMetadata(`/sound/${sound.slug}`, sound.name, sound.description, await parent);
}

export default async function Page({ params }: Props) {
  const sound = findSound((await params).slug);
  const index = sounds.indexOf(sound);
  const previous = sounds[(index + sounds.length - 1) % sounds.length];
  const next = sounds[(index + 1) % sounds.length];
  return (
    <DocsLayout key={sound.slug}>
      <header className="max-w-7xl!">
        <div data-preview-actions className="flex justify-end">
          <InstallActions name={`sound/${sound.slug}`} />
        </div>
      </header>
      <PreviewControls
        value={
          <PreviewNavigation
            label="sound"
            previous={{ name: previous.name, href: `/sound/${previous.slug}` }}
            next={{ name: next.name, href: `/sound/${next.slug}` }}
          />
        }
      >
        <ComponentPreview className="grid-cols-1 py-14">
          <div className="flex w-[calc(100%-2rem)] max-w-xl! flex-col gap-5 sm:gap-6">
            <h1 className="sr-only">{sound.name}</h1>
            <SoundLibrary key={sound.slug} detail={sound} />
          </div>
        </ComponentPreview>
      </PreviewControls>
      <DocsReveal stagger>
        <p className="typography-body">{sound.description}</p>
        <section className="mt-10 space-y-4">
          <h2 className="typography-section-title">Installation</h2>
          <InstallationMenu name={sound.slug} sound />
          <details>
            <summary className="cursor-pointer text-sm font-medium">
              Install the {sound.group} pack
            </summary>
            <div className="mt-4">
              <InstallationMenu name={`pack-${packSlug(sound.group)}`} sound />
            </div>
          </details>
        </section>
        <section className="mt-10 space-y-4">
          <h2 className="typography-section-title">How to use</h2>
          <p className="typography-body">
            Call <code>playSound()</code> inside your button’s click handler. The audio is included
            in the installed file.
          </p>
          <CodeBlock
            language="tsx"
            code={`"use client";

import { memo } from "react";
import { playSound } from "@/lib/sounds/${sound.slug}";

export const SoundButton = memo(function SoundButton() {
  return <button type="button" onClick={playSound}>Play ${sound.name}</button>;
});`}
          />
        </section>
        <section className="mt-10 space-y-4">
          <h2 className="typography-section-title">Playback controls</h2>
          <p className="typography-body">
            Use <code>useSound()</code> to control volume from 0 to 1, mute playback, or loop until
            you call <code>stop()</code>. A playback rate of 2 raises pitch by one octave and halves
            the duration.
          </p>
          <CodeBlock
            language="tsx"
            code={`"use client";

import { memo } from "react";
import { useSound } from "@/lib/sounds/${sound.slug}";

export const SoundControls = memo(function SoundControls() {
  const { play, stop } = useSound({
    volume: 0.75,
    playbackRate: 1,
    muted: false,
    loop: ${sound.slug === "loading"},
  });

  return (
    <>
      <button type="button" onClick={play}>Play ${sound.name}</button>
      <button type="button" onClick={stop}>Stop</button>
    </>
  );
});`}
          />
        </section>
      </DocsReveal>
    </DocsLayout>
  );
}
