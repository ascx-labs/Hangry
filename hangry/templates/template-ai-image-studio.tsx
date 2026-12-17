"use client";
import { memo, useState } from "react";
import { AIPromptInput } from "@/hangry/blocks/ai-prompt-input";
import { ImageAnnotation } from "@/hangry/blocks/image-annotation";
import { AIGenerationGallery } from "@/hangry/blocks/ai-generation-gallery";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const samples = ["/1.webp", "/2.webp", "/3.webp"];
export const AIImageStudio = memo(function AIImageStudio({
  brand = "Image studio",
  generate,
}: Readonly<{
  brand?: string;
  generate?: (prompt: { text: string; model: string; file?: File }) => Promise<string>;
}>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  const [images, setImages] = useState<{ src: string; prompt: string }[]>([]);
  return (
    <section className="grid min-w-0 w-full grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Create", "Gallery", "Annotate"].map((label, i) => (
            <Button
              variant={page === i ? "secondary" : "ghost"}
              key={label}
              aria-current={page === i ? "page" : undefined}
              onClick={() => setPage(i)}
            >
              {label}
            </Button>
          ))}
        </nav>
      </header>
      <motion.div
        className="min-w-0"
        animate={{ opacity: reduced ? 1 : [0.75, 1], y: reduced ? 0 : [page % 2 ? 4 : -4, 0] }}
        transition={{ duration: 0.16 }}
      >
        <div hidden={page !== 0}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <AIPromptInput
              placeholder="Describe an image…"
              models={["Editorial", "Abstract"]}
              onSend={async (prompt) => {
                const src = generate
                  ? await generate(prompt)
                  : samples[images.length % samples.length];
                setImages([{ src, prompt: prompt.text }, ...images]);
              }}
            />
            {!generate && (
              <p className="typography-body">Demo mode pairs prompts with sample images.</p>
            )}
            {images[0] ? <AIGenerationGallery key={images.length} images={images} /> : null}
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            {images.length ? (
              <AIGenerationGallery key={images.length} images={images} />
            ) : (
              <AIGenerationGallery />
            )}
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <ImageAnnotation key={images.length} src={images[0]?.src ?? samples[0]} />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
