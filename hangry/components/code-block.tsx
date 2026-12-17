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
import { CopyFeedback } from "./copy-feedback.shared";
import { HighlightedCode } from "./highlighted-code.shared";
import { toast } from "@/hangry/components/toast-store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/hangry/components/tabs";

const commentStyle = {
  color: "var(--muted-foreground)",
  fontStyle: "italic",
} as const;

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

type PackageManager = keyof typeof managerIcons;

interface CodeBlockProps {
  code?: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  commands?: Record<PackageManager, string>;
  packageManager?: PackageManager;
  onPackageManagerChange?: (manager: PackageManager) => void;
  className?: string;
}

export const CodeBlock = memo(function CodeBlock({
  code = 'const greeting = "Hello, world!";\nconsole.log(greeting);',
  language = "javascript",
  filename = "",
  showLineNumbers,
  commands,
  packageManager,
  onPackageManagerChange,
  className = "",
}: Readonly<CodeBlockProps>) {
  const [manager, setManager] = useState<PackageManager>("bun");
  const selectedManager = packageManager ?? manager;
  const displayedCode = commands ? commands[selectedManager] : code;
  const displayedLanguage = commands ? "bash" : language;
  const [copyResult, setCopyResult] = useState<{ code: string; success: boolean }>();
  const currentResult = copyResult?.code === displayedCode ? copyResult : undefined;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(displayedCode);
      const contentEvent = displayedLanguage === "text" ? "prompt_copied" : "code_copied";
      window.dispatchEvent(
        new CustomEvent("hangry:copy", {
          detail: commands ? "install_command_copied" : contentEvent,
        }),
      );
      setCopyResult({ code: displayedCode, success: true });
      const message = displayedLanguage === "text" ? "Prompt copied" : "Code copied";
      toast.success(commands ? "Install command copied" : message);
    } catch {
      setCopyResult({ code: displayedCode, success: false });
      toast.error("Could not copy. Select the text and copy it manually.");
    }
  }

  const content = (
    <div className={!commands ? "relative pr-12" : undefined}>
      {!commands && (
        <button
          type="button"
          aria-label="Copy code"
          title={currentResult?.success ? "Copied!" : "Copy code"}
          onClick={copyCode}
          className="absolute top-2 right-2 inline-flex size-9 items-center justify-center hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <CopyFeedback copied={currentResult?.success} />
        </button>
      )}
      {!commands && Boolean(filename) && (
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
    <div className={`relative w-full min-w-0 text-card-foreground ${className}`}>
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
      ) : (
        <div className="overflow-hidden rounded-lg surface-raised">{content}</div>
      )}
      <CopyStatus result={currentResult} />
    </div>
  );
});

const CopyStatus = memo(function CopyStatus({
  result,
}: Readonly<{ result?: { success: boolean } }>) {
  if (!result) return <output className="sr-only" />;
  return result.success ? (
    <output className="sr-only">Code copied to clipboard.</output>
  ) : (
    <output className="block border-t border-border px-4 py-2 text-xs text-muted-foreground">
      Could not copy. Select the code and copy it manually.
    </output>
  );
});

const CodeBlockHeader = memo(function CodeBlockHeader({
  copied,
  onCopy,
}: Readonly<{ copied?: boolean; onCopy: () => void }>) {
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
});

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
  const label = packageManager
    ? `${packageManager} installation command`
    : `${language || "Plain text"} code`;
  return (
    <pre
      tabIndex={0}
      aria-label={filename ? `Code from ${filename}` : label}
      className="flex max-w-full scrollbar-none gap-4 overflow-x-auto p-4 font-(family-name:--font-geist-mono) text-sm/6 focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden"
    >
      {Boolean(showLineNumbers) && (
        <span aria-hidden="true" className="shrink-0 text-right text-muted-foreground select-none">
          {code
            .split(/\r?\n/)
            .map((_, index) => index + 1)
            .join("\n")}
        </span>
      )}
      <HighlightedCode code={code} language={language} />
    </pre>
  );
});

const PackageManagerTabs = memo(function PackageManagerTabs() {
  return (
    <TabsList
      variant="line"
      className="min-w-0 flex-wrap justify-start"
      aria-label="Package manager"
    >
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
      className="flex min-w-0 items-center gap-2 font-(family-name:--font-geist-mono) text-sm/6"
      style={commentStyle}
    >
      <span aria-hidden="true">&#47;&#47;</span>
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
