import { Button } from "@/components/ui/button";
import p1 from "@/assets/consultation.png";
import p2 from "@/assets/construction.png";
import p3 from "@/assets/architecture.png";
import p4 from "@/assets/interior_design.png";

import { useState } from "react";
import { Link } from "@tanstack/react-router";
const services = [
  [
    "Consultation",
    p1,
    "Bring your site details, budget and ideas. Together we’ll outline the first steps.",
  ],
  ["Construction", p2, "Follow the build from foundations to handover with a single team on site."],
  [
    "Architecture",
    p3,
    "Plan rooms around daylight, airflow and the way your family moves through the house.",
  ],
  [
    "Interior design",
    p4,
    "Coordinate materials, lighting and storage across the rooms you use every day.",
  ],
];
export function WhatWeDo() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-surface">
      <div className="studio grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">Our services</p>
          <h2 className="mb-8">From plan to home</h2>
          {services.map(([title, , copy], i) => (
            <div key={title} className="border-t border-foreground/20">
              <Button
                variant="plain"
                size="auto"
                type="button"
                aria-expanded={active === i}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="flex items-center gap-4 py-5 text-xl w-full text-left"
              >
                <span className="text-xs">0{i + 1}</span>
                {title}
                <span className="ml-auto">{active === i ? "−" : "+"}</span>
              </Button>
              {active === i && <p className="pb-6 pl-8 leading-relaxed text-sm">{copy}</p>}
            </div>
          ))}
          <Button asChild variant="plain" size="auto">
            <Link className="inline-block mt-6 underline underline-offset-8" to="/construction">
              Explore services ↗
            </Link>
          </Button>
        </div>
        <div className="relative aspect-[5/4] md:aspect-[4/5]">
          {services.map(([title, img], i) => (
            <img
              loading="lazy"
              key={title}
              alt=""
              src={img}
              className={
                "absolute size-full object-cover motion-safe:transition-opacity duration-500 " +
                (active === i ? "opacity-100" : "opacity-0")
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
