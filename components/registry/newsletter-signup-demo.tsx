"use client";

import { memo, useState } from "react";
import { NewsletterSignup } from "@/hangry/blocks/newsletter-signup";

export const NewsletterSignupDemo = memo(function NewsletterSignupDemo() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <NewsletterSignup action={() => setSubmitted(true)}>
      <output className="mt-3 block min-h-5 text-sm text-muted-foreground">
        {submitted ? "Preview complete. No email was sent." : null}
      </output>
    </NewsletterSignup>
  );
});
