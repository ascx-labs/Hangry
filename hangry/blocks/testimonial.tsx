import { memo, type ComponentProps, type ReactNode } from "react";

type TestimonialProps = ComponentProps<"figure"> & {
  quote: string;
  author: string;
  attribution?: string;
  avatar?: ReactNode;
};

export const Testimonial = memo(function Testimonial({
  quote,
  author,
  attribution,
  avatar,
  className = "",
  ...props
}: TestimonialProps) {
  return (
    <figure
      {...props}
      className={`@container w-full rounded-md bg-card px-6 py-10 text-center ${className}`}
    >
      <blockquote className="mx-auto max-w-2xl font-serif text-xl leading-relaxed text-balance text-foreground @lg:text-3xl @lg:leading-snug">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mt-6 flex flex-col items-center gap-3 @lg:mt-8">
        {avatar}
        <div>
          <p className="text-sm font-semibold text-foreground">{author}</p>
          {attribution && <p className="mt-1 typography-caption">{attribution}</p>}
        </div>
      </figcaption>
    </figure>
  );
});
