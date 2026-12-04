"use client";

import { memo, useState, type ComponentProps } from "react";
import { usePathname } from "next/navigation";
import { AppWindow, LayoutGrid, RectangleHorizontal, Smartphone } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/hangry/components/button";
import SharedPreviewLayout from "@/components/registry/shared-preview-layout";

type ComponentPreviewProps = ComponentProps<"section"> & { fullBleed?: boolean };

const previewSizes = [
  { id: "wide", label: "Wide preview", icon: RectangleHorizontal, className: "" },
  { id: "browser", label: "Browser-width preview", icon: AppWindow, className: "max-w-5xl" },
  { id: "phone", label: "Phone-width preview", icon: Smartphone, className: "max-w-[390px]" },
  {
    id: "card",
    label: "Card preview",
    icon: LayoutGrid,
    className: "h-[min(68dvh,36rem)]! min-h-0! max-w-4xl overflow-auto rounded-3xl",
  },
] as const;

const ComponentPreview = memo(function ComponentPreview({
  children,
  className,
  fullBleed = false,
  ...props
}: ComponentPreviewProps) {
  const pathname = usePathname();
  const [category, name] = pathname.split("/").filter(Boolean).slice(-2);
  const [previewSize, setPreviewSize] = useState<(typeof previewSizes)[number]>(previewSizes[0]);
  const layoutId =
    category === "components" && name ? `catalog-preview-${category}-${name}` : undefined;

  return (
    <SharedPreviewLayout
      layoutId={layoutId}
      dataSlot="component-preview"
      className="relative mx-auto mb-10 w-full min-w-0 max-w-7xl rounded-3xl p-4 dark:bg-black"
    >
      <section
        aria-label="Component preview"
        {...props}
        data-preview-surface={category}
        className={cn(
          "surface-raised relative isolate mx-auto min-h-[max(24rem,calc(100dvh-8rem))] w-full min-w-0 rounded-2xl outline-[10px] outline-black scrollbar-none [--surface-color:var(--muted)] dark:[--surface-color:#131213] [&::-webkit-scrollbar]:hidden",
          fullBleed
            ? "overflow-hidden *:absolute *:inset-0 *:h-full *:w-full *:border-0!"
            : "grid place-items-center overflow-auto *:m-4 *:min-w-0",
          category === "components" || category === "blocks"
            ? fullBleed
              ? "*:mx-auto *:max-w-5xl"
              : "*:max-w-[min(var(--container-5xl),calc(100%-2rem))]"
            : !fullBleed && "*:max-w-[min(var(--container-4xl),calc(100%-2rem))]",
          className,
          previewSize.className,
        )}
      >
        {children}
      </section>
      <div
        role="group"
        aria-label="Preview display"
        className="absolute top-7 left-1/2 z-10 hidden -translate-x-1/2 items-center divide-x divide-border overflow-hidden rounded-xl border border-border bg-card sm:flex"
      >
        {previewSizes.map((size) => (
          <Button
            key={size.id}
            type="button"
            variant="ghost"
            aria-label={size.label}
            aria-pressed={previewSize.id === size.id}
            title={size.label}
            className="size-9 min-h-9! shrink-0 rounded-none! p-0! text-muted-foreground focus-visible:-outline-offset-2! aria-pressed:bg-muted aria-pressed:text-foreground"
            onClick={() => setPreviewSize(size)}
          >
            <size.icon className="size-5" aria-hidden="true" />
          </Button>
        ))}
      </div>
    </SharedPreviewLayout>
  );
});

export default ComponentPreview;
