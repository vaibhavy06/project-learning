"use client";

import { IoArrowForwardOutline } from "react-icons/io5";
import { experience } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-ink text-ivory">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><Reveal><p className="mono text-rose">02 / Experience</p></Reveal><Reveal delay={.08}><h2 className="section-title mt-5 text-[clamp(3rem,7vw,6rem)] text-white">The journey<br /><span className="italic text-blush">so far.</span></h2></Reveal></div>
          <Reveal delay={.12}><p className="max-w-sm text-white/55">A short timeline of building, learning and shipping meaningful software.</p></Reveal>
        </div>
        <div className="relative">
          <div className="timeline-line" />
          <div className="space-y-8">
            {experience.map((e, i) => (
              <Reveal key={e.company} delay={i * .06}>
                <article className="relative grid gap-5 rounded-[1.8rem] border border-white/10 bg-white/[.04] p-6 backdrop-blur-sm transition hover:border-rose/60 hover:bg-white/[.07] md:grid-cols-[110px_1fr_auto] md:items-center md:p-8">
                  <span className="timeline-dot absolute left-[1.05rem] top-8 h-3 w-3 rounded-full bg-cherry md:left-[-1.35rem]" />
                  <div><p className="mono text-[10px] text-rose">{e.year}</p><p className="display mt-2 text-2xl text-blush">{e.period}</p></div>
                  <div><div className="flex flex-wrap items-center gap-3"><h3 className="display text-3xl">{e.company}</h3>{e.link && <a href={e.link} target="_blank" rel="noreferrer" className="text-cherry" aria-label={`${e.company} website`}><IoArrowForwardOutline /></a>}</div><p className="mt-1 font-bold text-white/85">{e.role}</p><p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">{e.description}</p><div className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-white/50">{t}</span>)}</div></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
