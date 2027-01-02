import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { testimonials } from "@/lib/site-data";

const controls =
  "static size-11 translate-y-0 border-foreground/25 bg-transparent shadow-none hover:bg-foreground hover:text-background";

export function Testimonials() {
  return (
    <section className="studio" aria-labelledby="stories-heading">
      <Carousel
        aria-labelledby="stories-heading"
        opts={{ align: "start", loop: true, slidesToScroll: 1 }}
        className="rounded-xl border border-foreground/10 bg-surface p-4 sm:p-7 lg:p-10"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
          <h2 id="stories-heading" className="!mt-0">
            Homeowner stories
          </h2>
          <div className="flex gap-2">
            <CarouselPrevious type="button" className={controls} aria-label="Previous review" />
            <CarouselNext type="button" className={controls} aria-label="Next review" />
          </div>
        </div>
        <CarouselContent>
          {testimonials.map(({ name, location, rating, quote }, index) => (
            <CarouselItem
              key={name}
              aria-label={`${index + 1} of ${testimonials.length}`}
              className="basis-full md:basis-1/2 lg:basis-1/3"
            >
              <figure className="flex h-full flex-col rounded-lg border border-foreground/10 bg-background p-5 xl:p-7">
                <div
                  role="img"
                  aria-label={`${rating} out of 5 stars`}
                  className="flex gap-1 text-[#B18B47] dark:text-gold"
                >
                  {Array.from({ length: rating }, (_, i) => (
                    <Star key={i} aria-hidden="true" className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="my-6 grow text-base leading-relaxed text-foreground/90">
                  “{quote}”
                </blockquote>
                <figcaption className="border-t border-foreground/10 pt-4">
                  <p className="font-semibold">{name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{location}</p>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
