import { memo, type ComponentProps } from "react";
import { HighlightedCode } from "@/hangry/components/highlighted-code.shared";
import { cn } from "@/lib/cn";
import styles from "./codepreview.module.css";

type CodePreviewProps = Omit<ComponentProps<"pre">, "children"> & {
  code: string;
  language?: string;
};

const CodePreview = memo(function CodePreview({
  code,
  language = "text",
  className,
  ...props
}: Readonly<CodePreviewProps>) {
  return (
    <div className={cn(styles.entrance, "min-w-0")}>
      <pre
        tabIndex={0}
        aria-label={`${language} code`}
        {...props}
        className={cn(
          styles.preview,
          "my-3 max-w-full min-w-0 scrollbar-none overflow-x-auto border p-4 text-sm/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        <HighlightedCode code={code} language={language} />
      </pre>
    </div>
  );
});

export default CodePreview;
