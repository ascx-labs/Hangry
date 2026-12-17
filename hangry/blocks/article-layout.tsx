"use client";
import { memo, useId } from "react";

import { Avatar } from "@/hangry/components/avatar";
import { CopyButton } from "@/hangry/components/copy-button";
const seed = [
  {
    title: "Before the meeting",
    text: "We send one screen and a single question the day before a review. Everyone has time to form an opinion before the first person speaks.",
  },
  {
    title: "During the review",
    text: "We start with five minutes of reading. Each person marks the point where they got stuck, then we group similar notes.",
  },
  {
    title: "Afterwards",
    text: "One editor writes down the decision, who owns the change and when the team will see it again.",
  },
];
export const ArticleLayout = memo(function ArticleLayout({
  title = "A quieter product review",
  author = "Ari Kim",
  sections = seed,
}: Readonly<{ title?: string; author?: string; sections?: typeof seed }>) {
  const id = useId();
  return (
    <article className="grid w-full max-w-2xl gap-6">
      <h1 className="typography-page-title">{title}</h1>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-sm">
          <Avatar name={author} size={36} className="rounded-full" />
          {author}
        </div>
        <CopyButton
          text={[title, ...sections.map((s) => s.title + "\n" + s.text)].join("\n\n")}
          label="Copy article"
        />
      </div>
      <nav
        aria-label="In this article"
        className="flex flex-wrap gap-4 border-y border-border py-4"
      >
        {sections.map((s, i) => (
          <a className="text-sm underline underline-offset-4" key={s.title} href={"#" + id + i}>
            {s.title}
          </a>
        ))}
      </nav>
      {sections.map((s, i) => (
        <section key={s.title} id={id + i}>
          <h2 className="typography-section-title">{s.title}</h2>
          <p className="typography-body mt-3 whitespace-pre-line">{s.text}</p>
        </section>
      ))}
    </article>
  );
});
