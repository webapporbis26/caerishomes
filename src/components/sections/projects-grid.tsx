import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { projects } from "@/lib/site-data";
const homes = projects.filter(
  (p, i) =>
    projects.findIndex((other) => other.name === p.name && other.location === p.location) === i,
);
export function ProjectsGrid({
  limit,
  showViewAll = false,
}: {
  limit?: number;
  showViewAll?: boolean;
}) {
  return (
    <section id="projects" className="studio scroll-mt-24">
      <div className="flex flex-wrap gap-4 items-end justify-between mb-10">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>{limit ? "Selected homes" : "Our homes"}</h2>
        </div>
        {showViewAll && (
          <Button asChild variant="plain" size="auto">
            <Link className="underline underline-offset-8" to="/projects">
              All projects ↗
            </Link>
          </Button>
        )}
      </div>
      <div className="grid md:grid-cols-2 gap-x-10 gap-y-12">
        {homes.slice(0, limit).map((p, i) => (
          <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group">
            <div className="overflow-hidden">
              <img
                loading="lazy"
                alt={p.name}
                src={p.img}
                className={
                  "w-full object-cover motion-safe:transition-transform duration-700 motion-safe:group-hover:scale-105 " +
                  (limit && [1, 2].includes(i) ? "aspect-[5/4]" : "aspect-[3/2]")
                }
              />
            </div>
            <h3 className="font-display text-2xl md:text-3xl mt-5">
              {p.name} <span className="float-right">↗</span>
            </h3>
            <p className="mt-2 text-sm opacity-75">
              {p.location} · {p.type}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
