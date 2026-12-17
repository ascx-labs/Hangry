import { memo } from "react";
import Image, { type ImageProps } from "next/image";

export type LogoVariant = "logo" | "wordmark";

const logoVariants: Record<LogoVariant, Pick<ImageProps, "src" | "alt" | "width" | "height">> = {
  logo: {
    src: "/logo.svg",
    alt: "Logo",
    width: 40,
    height: 40,
  },
  wordmark: {
    src: "/wordmark.svg",
    alt: "Wordmark",
    width: 160,
    height: 40,
  },
};

type LogoProps = Readonly<{
  variant?: LogoVariant;
}> &
  Pick<ImageProps, "className" | "preload" | "sizes" | "style">;

const Logo = memo(function Logo({ variant = "wordmark", ...imageProps }: LogoProps) {
  const logo = logoVariants[variant];
  const { style, ...props } = imageProps;

  return (
    <>
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        style={{ height: "auto", ...style }}
        {...props}
        className={`${props.className ?? ""} ${variant === "wordmark" ? "hidden dark:block" : ""}`}
      />
      {variant === "wordmark" && (
        <Image
          src="/wordmark-light.svg"
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          style={{ height: "auto", ...style }}
          {...props}
          className={`${props.className ?? ""} dark:hidden`}
        />
      )}
    </>
  );
});

export default Logo;
