import { Button } from "@/components/ui/button";
import * as React from "react";
import residence from "@/assets/hero-residence.svg";
import desk1 from "@/assets/desk/hero 1 desk.webp";
import desk2 from "@/assets/desk/hero 2 desk.webp";
import desk3 from "@/assets/desk/hero 3 desk.webp";
import mob1 from "@/assets/mob/hero 1 mob.webp";
import mob2 from "@/assets/mob/hero 2 mob.webp";
import mob3 from "@/assets/mob/hero 3 mob.webp";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Link } from "@tanstack/react-router";
import type { CarouselApi } from "@/components/ui/carousel";
import { useReducedMotion } from "framer-motion";

const slides = [
  [residence, residence],
  [desk1, mob1],
  [desk2, mob2],
  [desk3, mob3],
];

export function Hero() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [slide, setSlide] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const reduced = useReducedMotion();
  const player = React.useMemo(
    () => Autoplay({ delay: 8500, playOnInit: false, stopOnInteraction: true }),
    [],
  );
  React.useEffect(() => {
    if (!api) return;
    const update = () => setSlide(api.selectedScrollSnap());
    api.on("select", update);
    if (!reduced && !paused) player.play();
    return () => {
      api.off("select", update);
      player.stop();
    };
  }, [api, paused, player, reduced]);
  return (
    <section
      data-first-slide={slide === 0 ? "" : undefined}
      className="relative isolate bg-background text-white [text-shadow:0_1px_3px_#242421]"
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }}
    >
      <Carousel
        opts={{ loop: true }}
        setApi={setApi}
        plugins={[player]}
        onPointerDown={(event) => {
          if (!(event.target as Element).closest("button")) setPaused(true);
        }}
      >
        <CarouselContent className="ml-0">
          {slides.map(([desktop, mobile], i) => (
            <CarouselItem key={desktop} className="relative pl-0">
              <picture>
                <source media="(max-width:768px)" srcSet={mobile} />
                <img
                  alt=""
                  fetchPriority={i === 0 ? "high" : "auto"}
                  src={desktop}
                  className="h-[max(640px,100svh)] w-full object-cover"
                />
              </picture>
              {i !== 0 && (
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,#0009,transparent_34%,#000c)]" />
              )}
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="absolute bottom-20 left-[6%] flex gap-3 items-center">
          <CarouselPrevious className="static translate-y-0 bg-transparent size-11 border-white/50" />
          <span className="text-xs tracking-widest">
            0{slide + 1} / 0{slides.length}
          </span>
          <CarouselNext className="static translate-y-0 bg-transparent size-11 border-white/50" />
          {!reduced && (
            <Button
              variant="plain"
              size="auto"
              type="button"
              className="text-xs p-3"
              onClick={() => setPaused(!paused)}
            >
              {paused ? "Play" : "Pause"}
            </Button>
          )}
        </div>
      </Carousel>
      <div className="absolute bottom-40 left-[6%] right-[6%] pointer-events-none">
        <p className="eyebrow text-white">Residential construction · Kerala</p>
        <h1 className="font-display text-[clamp(2.75rem,6vw,6.5rem)] tracking-tight leading-[1.06] my-6">
          Homes built around
          <br />
          <em className="text-[#f2d8a6]">your life.</em>
        </h1>
        <div className="flex flex-wrap gap-5 items-center text-sm font-medium">
          <Button asChild variant="plain" size="auto">
            <Link
              className="pointer-events-auto [text-shadow:none] bg-white text-black px-5 py-4 hover:bg-[#efd8ab]"
              to="/projects"
            >
              Explore projects ↗
            </Link>
          </Button>
          <Button asChild variant="plain" size="auto">
            <Link className="pointer-events-auto underline underline-offset-8 py-3" to="/contact">
              Get a quote
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
