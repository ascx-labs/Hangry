"use client";
import { memo, useState } from "react";
import { Testimonial } from "./testimonial";
import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
const seed = [
  {
    author: "Ali Ray",
    role: "Producer",
    quote: "We can follow a project from the first sketch to the published page.",
  },
  {
    author: "Rae Lee",
    role: "Designer",
    quote: "There is one place to look when a client asks what changed.",
  },
  {
    author: "Mina Rose",
    role: "Engineer",
    quote: "The same brief now guides both design and implementation.",
  },
];
export const TestimonialsCarousel = memo(function TestimonialsCarousel({
  quotes = seed,
}: Readonly<{ quotes?: typeof seed }>) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const q = quotes[index] ?? quotes[0];
  if (!q) return null;
  return (
    <section className="grid w-full max-w-3xl grid-cols-1 gap-4" aria-label="Testimonials">
      <motion.div
        key={q.author}
        aria-live="polite"
        initial={reduced ? false : { opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <Testimonial
          quote={q.quote}
          author={q.author}
          attribution={q.role}
          avatar={<Avatar name={q.author} size={40} className="rounded-full" />}
        />
      </motion.div>
      <div className="flex items-center justify-center gap-5">
        <Button
          aria-label="Previous quote"
          variant="outline"
          size="icon"
          onClick={() => setIndex((index + quotes.length - 1) % quotes.length)}
        >
          <ArrowLeft size={16} />
        </Button>
        <output className="typography-caption">
          {index + 1} of {quotes.length}
        </output>
        <Button
          variant="outline"
          aria-label="Next quote"
          size="icon"
          onClick={() => setIndex((index + 1) % quotes.length)}
        >
          <ArrowRight size={16} />
        </Button>
      </div>
    </section>
  );
});
