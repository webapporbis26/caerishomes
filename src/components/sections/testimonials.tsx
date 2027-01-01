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
        <button
          className="size-12 border rounded-full"
          aria-label="Previous review"
          onClick={() => setIndex((index + testimonials.length - 1) % testimonials.length)}
        >
          ←
        </button>
        {index + 1} / {testimonials.length}
        <button
          className="size-12 border rounded-full"
          aria-label="Next review"
          onClick={() => setIndex((index + 1) % testimonials.length)}
        >
          →
        </button>
      </div>
    </section>
  );
}
