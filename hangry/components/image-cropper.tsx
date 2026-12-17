"use client";
import { rangeStyles } from "../lib/range-styles";
import { memo } from "react";
import {
  ImageCropper as Root,
  ImageCropperViewport,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperZoom,
  type ImageCrop,
} from "@ui-sdk/react/image-cropper";
import { cropImage } from "@ui-sdk/react/image";
import { Button } from "./button";
import { useState } from "react";

type ImageCropperProps = Readonly<{ src: string; alt: string }>;
export const ImageCropper = memo(function ImageCropper({ src, alt }: ImageCropperProps) {
  const [crop, setCrop] = useState<ImageCrop>();
  const [error, setError] = useState("");
  async function save() {
    if (!crop) return;
    try {
      const file = await cropImage(src, crop, { width: 512 });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = "crop." + file.type.split("/")[1];
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      setError("");
    } catch {
      setError("Unable to export this image.");
    }
  }
  return (
    <Root
      aria-label={alt}
      src={src}
      mode="frame"
      aspectRatio={1}
      onCropChange={setCrop}
      className="grid justify-items-center gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm"
    >
      <ImageCropperViewport className="relative size-56 overflow-hidden rounded-xl ring-1 ring-border">
        <ImageCropperImage alt={alt} />
        <ImageCropperSelection className="border-2 border-background" />
      </ImageCropperViewport>
      <ImageCropperZoom aria-label="Zoom" className={[rangeStyles, "w-48"].join(" ")} />
      <Button disabled={!crop} onClick={save}>
        Download crop
      </Button>
      {error ? <output className="typography-caption">{error}</output> : null}
    </Root>
  );
});
