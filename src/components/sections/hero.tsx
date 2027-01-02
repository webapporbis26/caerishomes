import { Link } from "@tanstack/react-router";
import residence from "@/assets/hero-residence.svg";

export function Hero() {
  return (
    <section className="bg-background pt-[102px] text-foreground">
      <img
        src={residence}
        width={1906}
        height={825}
        fetchPriority="high"
        alt="White two-storey Kerala home with a tiled roof and timber-lined verandah"
        className="block h-auto w-full"
      />
      <div className="mx-auto flex w-[88%] max-w-[1350px] flex-wrap items-center justify-between gap-6 py-9 md:py-12">
        <div>
          <p className="eyebrow">Residential construction · Kerala</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,5rem)] leading-[1.1] tracking-tight">
            Homes built around <em className="text-[#88672e] dark:text-gold">your life.</em>
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
          <Link
            className="bg-foreground px-5 py-4 text-background hover:bg-[#876526] hover:text-white"
            to="/projects"
          >
            Explore projects ↗
          </Link>
          <Link className="py-3 underline underline-offset-8" to="/contact">
            Get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
