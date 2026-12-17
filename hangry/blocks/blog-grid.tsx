"use client";
import { memo, useState } from "react";
import Image from "next/image";
import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
const seed = [
  {
    title: "A quieter product review",
    topic: "Process",
    date: "May 18",
    cover: "/1.webp",
    href: "/blocks/article-layout",
  },
  {
    title: "Rebuilding our launch workflow",
    topic: "Process",
    date: "May 6",
    cover: "/3.webp",
    href: "/blocks/case-study",
  },
  {
    title: "Studies in texture",
    topic: "Design",
    date: "April 29",
    cover: "/5.webp",
    href: "/blocks/before-after-showcase",
  },
];
export const BlogGrid = memo(function BlogGrid({
  posts = seed,
}: Readonly<{ posts?: typeof seed }>) {
  const [tag, setTag] = useState("All");
  return (
    <section className="@container grid w-full gap-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Field notes</h2>
        <div className="flex flex-wrap gap-1">
          {["All", ...new Set(posts.map((p) => p.topic))].map((t) => (
            <Button
              size="compact"
              key={t}
              variant={tag === t ? "primary" : "secondary"}
              onClick={() => setTag(t)}
            >
              {t}
            </Button>
          ))}
        </div>
      </header>
      <div className="grid gap-4 @xl:grid-cols-3">
        {posts
          .filter((p) => tag === "All" || tag === p.topic)
          .map((p) => (
            <Card
              key={p.title}
              as="a"
              href={p.href}
              className="max-w-none overflow-hidden rounded-xl border border-border"
              size="flush"
            >
              <Image
                src={p.cover}
                width={480}
                height={300}
                sizes="(max-width:640px) 90vw, 330px"
                alt=""
                className="aspect-8/5 w-full object-cover"
              />
              <div className="p-4">
                <p className="typography-caption">
                  {p.topic} · {p.date}
                </p>
                <h3 className="mt-2 typography-subsection-title">{p.title}</h3>
              </div>
            </Card>
          ))}
      </div>
    </section>
  );
});
