"use client";

import { memo, useCallback, useState } from "react";
import { Toc, type TocItem } from "@/hangry/components/toc";

const tocClass = "docs-page-toc";
const previewSelector = "[data-slot=component-preview]";
const DocsToc = memo(function DocsToc() {
  const [items, setItems] = useState<TocItem[]>([]);

  const collectSections = useCallback((root: HTMLDivElement | null) => {
    const article = root?.closest("article");
    if (!article) return;

    const ids = new Set<string>();
    const sections = Array.from(
      article.querySelectorAll<HTMLElement>("h1, h2, h3, h4, [data-slot=component-preview]"),
    ).filter((section) => section.matches(previewSelector) || !section.closest(previewSelector));
    setItems(
      sections.map((section) => {
        const isPreview = section.matches(previewSelector);
        const base =
          section.id ||
          (isPreview ? "preview" : section.innerText)
            .toLowerCase()
            .trim()
            .replace(/[^\p{L}\p{N}\s-]/gu, "")
            .replace(/\s+/g, "-");
        let id = base;
        let suffix = 1;
        while (ids.has(id)) id = `${base}-${suffix++}`;
        ids.add(id);
        section.id = id;
        return {
          id,
          label: isPreview ? "Preview" : section.innerText,
          level: isPreview
            ? 2
            : (Math.min(3, Math.max(1, Number(section.tagName.slice(1)))) as TocItem["level"]),
        };
      }),
    );
  }, []);

  return (
    <div ref={collectSections} className="contents">
      {items.length > 0 && (
        <Toc
          items={items}
          title="On this page"
          className={`${tocClass} fixed! top-1/2 right-6 z-40 flex -translate-y-1/2`}
        />
      )}
    </div>
  );
});

export default DocsToc;
