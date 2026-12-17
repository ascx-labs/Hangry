"use client";

import { memo, useEffect, useRef } from "react";

const grammars = {
  javascript: () => import("highlight.js/lib/languages/javascript"),
  typescript: () => import("highlight.js/lib/languages/typescript"),
  bash: () => import("highlight.js/lib/languages/bash"),
  css: () => import("highlight.js/lib/languages/css"),
  json: () => import("highlight.js/lib/languages/json"),
  python: () => import("highlight.js/lib/languages/python"),
  xml: () => import("highlight.js/lib/languages/xml"),
};

type Language = keyof typeof grammars;
const aliases: Record<string, Language> = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  sh: "bash",
  shell: "bash",
  html: "xml",
  markup: "xml",
  py: "python",
};

async function loadHighlighter(language: Language) {
  const markup = language === "javascript" || language === "typescript";
  const [{ default: hljs }, grammar, xml] = await Promise.all([
    import("highlight.js/lib/core"),
    grammars[language](),
    markup ? grammars.xml() : undefined,
  ]);
  if (xml && !hljs.getLanguage("xml")) hljs.registerLanguage("xml", xml.default);
  if (!hljs.getLanguage(language)) {
    hljs.registerLanguage(language, (api) => {
      const definition = grammar.default(api);
      if (language === "bash") {
        definition.contains.unshift(
          { scope: "built_in", match: /\b(?:bunx?|npx|npm|pnpm|yarn|shadcn)\b/ },
          { scope: "string", match: /https?:\/\/[^\s"'<>]+/ },
        );
      }
      return definition;
    });
  }
  return hljs;
}

export const HighlightedCode = memo(function HighlightedCode({
  code,
  language,
}: Readonly<{ code: string; language: string }>) {
  const ref = useRef<HTMLElement>(null);
  const name = language.toLowerCase();
  const id = Object.keys(aliases).includes(name) ? aliases[name] : name;
  const grammar = Object.keys(grammars).includes(id) ? (id as Language) : undefined;

  useEffect(() => {
    const element = ref.current;
    if (!element || !grammar) return;

    let cancelled = false;
    const load = () => {
      void loadHighlighter(grammar)
        .then((hljs) => {
          if (cancelled) return;
          // Highlight.js marks processed nodes. Reset the marker for edited snippets.
          delete element.dataset.highlighted;
          element.textContent = code;
          element.classList.add(`language-${grammar}`);
          hljs.highlightElement(element);
        })
        .catch(() => {
          // The original text stays readable if a grammar chunk fails to load.
        });
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              if (!entries.some((entry) => entry.isIntersecting)) return;
              observer?.disconnect();
              load();
            },
            { rootMargin: "120px" },
          );
    if (observer) observer.observe(element);
    else load();
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [code, grammar]);

  const className =
    "min-w-max font-(family-name:--font-geist-mono) [&_.hljs-attr]:text-info [&_.hljs-built_in]:text-(--tone-purple) [&_.hljs-comment]:text-muted-foreground [&_.hljs-comment]:italic [&_.hljs-keyword]:text-success [&_.hljs-literal]:text-warning [&_.hljs-name]:text-success [&_.hljs-number]:text-warning [&_.hljs-string]:text-info";
  return (
    <code key={grammar} ref={ref} className={className}>
      {code}
    </code>
  );
});
