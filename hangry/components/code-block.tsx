"use client";

import { memo, useState, type ComponentType, type SVGProps } from "react";
import {
  BashDark,
  Bun,
  CSSNew,
  HTML5,
  JSON as JsonIcon,
  JavaScript,
  NPM,
  PnpmDark,
  Python,
  ReactDark,
  TypeScript,
  Yarn,
} from "@ridemountainpig/svgl-react";
import { FileCode } from "lucide-react";
import { CopyFeedback } from "@/hangry/components/copy-feedback.shared";
import { Highlight, type PrismTheme } from "prism-react-renderer";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-json";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-python";
import { toast } from "@/hangry/components/toast-store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/hangry/components/tabs";
import { GuideCard } from "@/hangry/components/guide-card";

Prism.languages.insertBefore("bash", "function", {
  command: {
    pattern: /(^|\s)(?:bunx|bun|npx|npm|pnpm|yarn|shadcn(?:@[^\s]+)?)(?=\s|$)/,
    lookbehind: true,
  },
  url: /\bhttps?:\/\/[^\s"'<>]+/,
});

const commentStyle = {
  color: "light-dark(#557267, #94a8a0)",
  fontStyle: "italic",
} as const;

const prismTheme: PrismTheme = {
  plain: { color: "var(--card-foreground)", backgroundColor: "transparent" },
  styles: [
    {
      types: ["comment", "prolog", "doctype", "cdata"],
      style: commentStyle,
    },
    {
      types: ["punctuation", "operator"],
      style: { color: "light-dark(#315d50, #a6b3ad)" },
    },
    {
      types: ["keyword", "tag", "selector", "atrule"],
      style: { color: "light-dark(var(--color-dark-green), var(--color-spring-green))" },
    },
    {
      types: ["string", "char", "attr-value", "url"],
      style: { color: "light-dark(#285ee8, #6bd8ff)" },
    },
    {
      types: ["number", "boolean", "constant"],
      style: { color: "light-dark(#a85d00, #ffe77a)" },
    },
    {
      types: ["function", "class-name", "property", "attr-name"],
      style: { color: "var(--card-foreground)" },
    },
    {
      types: ["builtin", "important", "command"],
      style: { color: "light-dark(#8244d8, #c29aff)" },
    },
  ],
};

const managerIcons = { bun: Bun, npm: NPM, pnpm: PnpmDark, yarn: Yarn };
const languageIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  javascript: JavaScript,
  js: JavaScript,
  typescript: TypeScript,
  ts: TypeScript,
  jsx: ReactDark,
  tsx: ReactDark,
  bash: BashDark,
  sh: BashDark,
  shell: BashDark,
  css: CSSNew,
  html: HTML5,
  xml: HTML5,
  json: JsonIcon,
  python: Python,
  py: Python,
};

interface CodeBlockProps {
  code?: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  commands?: Record<"bun" | "npm" | "pnpm" | "yarn", string>;
  packageManager?: "bun" | "npm" | "pnpm" | "yarn";
  onPackageManagerChange?: (manager: "bun" | "npm" | "pnpm" | "yarn") => void;
  className?: string;
}

export function CodeBlock({
  code = 'const greeting = "Hello, world!";\nconsole.log(greeting);',
  language = "javascript",
  filename = "",
  showLineNumbers,
  commands,
  packageManager,
  onPackageManagerChange,
  className = "",
}: CodeBlockProps = {}) {
  const [manager, setManager] = useState<"bun" | "npm" | "pnpm" | "yarn">("bun");
  const selectedManager = packageManager ?? manager;
  const displayedCode = commands ? commands[selectedManager] : code;
  const displayedLanguage = commands ? "bash" : language;
  const [copyResult, setCopyResult] = useState<{ code: string; success: boolean }>();
  const currentResult = copyResult?.code === displayedCode ? copyResult : undefined;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(displayedCode);
      setCopyResult({ code: displayedCode, success: true });
      toast.success(
        commands
          ? "Install command copied"
          : displayedLanguage === "text"
            ? "Prompt copied"
            : "Code copied",
      );
    } catch {
      setCopyResult({ code: displayedCode, success: false });
      toast.error("Could not copy. Select the text and copy it manually.");
    }
  }

  const useGuideBorder =
    !commands && !["text", "bash", "sh", "shell"].includes(displayedLanguage.toLowerCase());
  const content = (
    <div className={!commands ? "relative pr-12" : undefined}>
      {!commands && (
        <button
          type="button"
          aria-label="Copy code"
          title={currentResult?.success ? "Copied!" : "Copy code"}
          onClick={copyCode}
          className="absolute right-2 top-2 inline-flex size-9 items-center justify-center hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <CopyFeedback copied={currentResult?.success} />
        </button>
      )}
      {!commands && filename && (
        <div className="px-4 pt-4 [&+pre]:pt-0">
          <CodeLanguageLabel language={displayedLanguage} filename={filename} />
        </div>
      )}
      <CodeBlockRenderer
        code={displayedCode}
        language={displayedLanguage}
        filename={filename}
        showLineNumbers={
          showLineNumbers ??
          (!commands && !["text", "bash", "sh", "shell"].includes(language.toLowerCase()))
        }
        packageManager={commands ? selectedManager : undefined}
      />
    </div>
  );

  return (
    <div className={`lazy-code-block relative w-full min-w-0 text-card-foreground ${className}`}>
      {commands ? (
        <Tabs
          value={selectedManager}
          onValueChange={(value) => {
            const next = value as keyof typeof managerIcons;
            setManager(next);
            onPackageManagerChange?.(next);
          }}
        >
          <CodeBlockHeader copied={currentResult?.success} onCopy={copyCode} />
          {(["bun", "npm", "pnpm", "yarn"] as const).map((option) => (
            <TabsContent
              key={option}
              value={option}
              className="overflow-hidden rounded-lg surface-raised"
            >
              {selectedManager === option ? content : null}
            </TabsContent>
          ))}
        </Tabs>
      ) : useGuideBorder ? (
        <GuideCard className="[clip-path:inset(12px)]">{content}</GuideCard>
      ) : (
        <div className="overflow-hidden rounded-lg surface-raised">{content}</div>
      )}
      <span
        role="status"
        className={
          currentResult && !currentResult.success
            ? "block border-t border-border px-4 py-2 text-xs text-muted-foreground"
            : "sr-only"
        }
      >
        {currentResult?.success
          ? "Code copied to clipboard."
          : currentResult
            ? "Could not copy. Select the code and copy it manually."
            : ""}
      </span>
    </div>
  );
}

function CodeBlockHeader({ copied, onCopy }: { copied?: boolean; onCopy: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <PackageManagerTabs />
      <button
        type="button"
        aria-label="Copy code"
        title={copied ? "Copied!" : "Copy code"}
        onClick={onCopy}
        className="ml-auto inline-flex size-9 shrink-0 items-center justify-center hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
      >
        <CopyFeedback copied={copied} />
      </button>
    </div>
  );
}

const CodeBlockRenderer = memo(function CodeBlockRenderer({
  code,
  language,
  filename,
  showLineNumbers,
  packageManager,
}: {
  code: string;
  language: string;
  filename: string;
  showLineNumbers: boolean;
  packageManager?: string;
}) {
  const languageId =
    (
      {
        js: "javascript",
        ts: "typescript",
        sh: "bash",
        shell: "bash",
        html: "markup",
        xml: "markup",
        py: "python",
      } as Record<string, string>
    )[language.toLowerCase()] ?? language.toLowerCase();
  return (
    <pre
      tabIndex={0}
      aria-label={
        filename
          ? `Code from ${filename}`
          : packageManager
            ? `${packageManager} installation command`
            : `${language || "Plain text"} code`
      }
      className="flex max-w-full gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-4 font-[family-name:var(--font-geist-mono)] text-sm leading-6 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <Highlight prism={Prism} code={code} language={languageId} theme={prismTheme}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <code className="min-w-max font-[family-name:var(--font-geist-mono)]">
            {tokens.map((line, index) => (
              <div key={index} {...getLineProps({ line })} className="flex min-w-full">
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    className="mr-4 shrink-0 select-none text-right text-muted-foreground"
                  >
                    {index + 1}
                  </span>
                )}
                <span>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </code>
        )}
      </Highlight>
    </pre>
  );
});

const PackageManagerTabs = memo(function PackageManagerTabs() {
  return (
    <TabsList variant="line" aria-label="Package manager">
      {(["bun", "npm", "pnpm", "yarn"] as const).map((option) => {
        const ManagerIcon = managerIcons[option];
        return (
          <TabsTrigger key={option} value={option}>
            <ManagerIcon
              width={16}
              height={16}
              aria-hidden="true"
              focusable="false"
              className="shrink-0"
            />
            {option}
          </TabsTrigger>
        );
      })}
    </TabsList>
  );
});

const CodeLanguageLabel = memo(function CodeLanguageLabel({
  language,
  filename,
}: {
  language: string;
  filename: string;
}) {
  const LanguageIcon = languageIcons[language.toLowerCase()] ?? FileCode;
  return (
    <span
      className="flex min-w-0 items-center gap-2 font-[family-name:var(--font-geist-mono)] text-sm leading-6"
      style={commentStyle}
    >
      <span aria-hidden="true">{"//"}</span>
      <LanguageIcon
        width={16}
        height={16}
        aria-hidden="true"
        focusable="false"
        className="shrink-0"
      />
      <span className="truncate">{filename || language || "Code"}</span>
    </span>
  );
});
