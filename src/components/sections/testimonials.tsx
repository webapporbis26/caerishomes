import { Button } from "@/components/ui/button";
import { useState } from "react";
import { testimonials } from "@/lib/site-data";
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  return (
    <section className="studio text-center">
      <p className="eyebrow">Homeowner stories</p>
      <div aria-live="polite">
        <blockquote className="max-w-4xl mx-auto font-display text-3xl md:text-5xl leading-snug my-10">
          “{t.quote}”
        </blockquote>
        <p>
          {t.name} · {t.location}
        </p>
      </div>
      <div className="flex gap-6 justify-center items-center mt-8">
        <Button
          variant="plain"
          size="auto"
          type="button"
          className="size-12 border rounded-full"
          aria-label="Previous review"
          onClick={() => setIndex((index + testimonials.length - 1) % testimonials.length)}
        >
          ←
        </Button>
        {index + 1} / {testimonials.length}
        <Button
          variant="plain"
          size="auto"
          type="button"
          className="size-12 border rounded-full"
          aria-label="Next review"
          onClick={() => setIndex((index + 1) % testimonials.length)}
        >
          →
        </Button>
      </div>
    </section>
  );
}
