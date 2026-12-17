import Link from "next/link";
import Image from "next/image";
import { memo } from "react";

export const SiteWordmark = memo(function SiteWordmark({
  brand,
  large = false,
  tone = "auto",
}: Readonly<{ brand: string; large?: boolean; tone?: "auto" | "inverted" | "dark" | "light" }>) {
  const visibility = {
    auto: ["hidden dark:block", "dark:hidden"],
    inverted: ["dark:hidden", "hidden dark:block"],
    dark: ["block", "hidden"],
    light: ["hidden", "block"],
  }[tone];
  const size = large ? "block w-full" : "inline-flex w-28 max-w-full";
  return (
    <Link href="/" aria-label={brand + " home"} className={size}>
      {brand === "Hangry UI" ? (
        <>
          {tone !== "light" && (
            <Image
              alt={brand}
              src="/wordmark.svg"
              width={981}
              height={214}
              className={["h-auto w-full", visibility[0]].join(" ")}
            />
          )}
          {tone !== "dark" && (
            <Image
              alt={brand}
              src="/wordmark-light.svg"
              width={981}
              height={214}
              className={["h-auto w-full", visibility[1]].join(" ")}
            />
          )}
        </>
      ) : (
        <span
          className={large ? "text-6xl font-semibold tracking-tight break-all" : "font-semibold"}
        >
          {brand}
        </span>
      )}
    </Link>
  );
});
