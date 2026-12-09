"use client";

import { milestones } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Milestones() {
  return (
    <section className="section-pad bg-blush/45">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><p className="section-label mono">03 / Milestones</p><h2 className="section-title mt-5 text-[clamp(2.8rem,6vw,5.5rem)]">Little milestones,<br /><span className="italic text-cherry">big dreams.</span></h2></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {milestones.map((m, i) => <Reveal key={m.title} delay={i * .07}><article className="card group h-full p-6 transition hover:-translate-y-1 hover:border-cherry/40"><p className="display text-5xl text-cherry">{m.year}</p><h3 className="mt-5 text-lg font-bold">{m.title}</h3><p className="mt-2 text-sm leading-6 text-ink/60">{m.text}</p></article></Reveal>)}
        </div>
      </div>
    </section>
  );
}
