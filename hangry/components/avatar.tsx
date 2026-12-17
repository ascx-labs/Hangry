"use client";

import { useState } from "react";

interface AvatarProps {
  src?: string;
  name?: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, name = "Alex Morgan", size = 48, className = "" }: AvatarProps = {}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  // Registry consumers can use any React framework and image URL.
  /* eslint-disable @next/next/no-img-element */
  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-secondary text-sm font-semibold text-secondary-foreground ${className}`}
    >
      {src && failedSrc !== src ? (
        <img
          src={src}
          alt={name}
          width={size}
          height={size}
          ref={(image) => {
            if (!image) return;
            const fail = () => setFailedSrc(src);
            if (image.complete && !image.naturalWidth) fail();
            image.addEventListener("error", fail);
            return () => image.removeEventListener("error", fail);
          }}
          className="size-full object-cover"
        />
      ) : (
        <>
          <span aria-hidden="true">{initials || "?"}</span>
          <span className="sr-only">{name}</span>
        </>
      )}
    </span>
  );
}
