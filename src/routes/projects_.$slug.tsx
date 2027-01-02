import { Button } from "@/components/ui/button";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "@/lib/site-data";
import { SiteLayout } from "@/components/site/site-layout";
export const Route = createFileRoute("/projects_/$slug")({
  loader: ({ params }) => {
    const home = projects.find((p) => p.slug === params.slug);
    if (!home) throw notFound();
    return projects.filter((p) => p.name === home.name && p.location === home.location);
  },
  head: ({ loaderData }) => ({
    meta: [{ title: (loaderData?.[0]?.name ?? "Projects") + " | Caeris Homes" }],
  }),
  component: Project,
});
function Project() {
  const photos = Route.useLoaderData(),
    home = photos[0];
  return (
    <SiteLayout>
      <article className="studio mt-20">
        <Link to="/projects">← All projects</Link>
        <h1 className="font-display text-4xl md:text-7xl mt-10">{home.name}</h1>
        <p className="my-6">
          {home.type} · {home.location}
        </p>
        {photos.map((p, i) => (
          <img
            key={p.slug}
            src={p.img}
            alt={home.name + " — view " + (i + 1)}
            className="w-full mb-6"
            loading={i ? "lazy" : "eager"}
          />
        ))}
        <Button asChild variant="plain" size="auto">
          <Link className="inline-block bg-foreground text-background p-5" to="/contact">
            Discuss your home ↗
          </Link>
        </Button>
      </article>
    </SiteLayout>
  );
}
