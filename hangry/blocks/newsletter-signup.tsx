import { memo, useId, type ComponentProps } from "react";
import { Button } from "@/hangry/components/button";

type NewsletterSignupProps = Omit<ComponentProps<"section">, "title"> & {
  action: NonNullable<ComponentProps<"form">["action"]>;
  title?: string;
  description?: string;
  submitLabel?: string;
};

export const NewsletterSignup = memo(function NewsletterSignup({
  action,
  title = "Get product updates",
  description = "A short email when we ship something new.",
  submitLabel = "Subscribe",
  className = "",
  children,
  ...props
}: NewsletterSignupProps) {
  const id = useId();
  return (
    <section
      {...props}
      className={`@container w-full rounded-md border border-border bg-card p-5 sm:p-8 ${className}`}
    >
      <h2 id={`${id}-title`} className="typography-section-title">
        {title}
      </h2>
      <p className="mt-2 typography-body">{description}</p>
      <form
        action={action}
        method={typeof action === "string" ? "post" : undefined}
        aria-labelledby={`${id}-title`}
        className="mt-6 max-w-lg"
      >
        <label htmlFor={`${id}-email`} className="text-sm font-medium">
          Email address
        </label>
        <div className="mt-2 flex flex-col gap-2 @sm:flex-row">
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            placeholder="you@example.com"
            className="min-h-12 min-w-0 flex-1 rounded-md border border-border bg-background px-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          />
          <Button type="submit" className="min-h-12!">
            {submitLabel}
          </Button>
        </div>
        {children}
      </form>
    </section>
  );
});
