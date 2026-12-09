"use client";

import { IoHeartOutline } from "react-icons/io5";
import { about } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden bg-blush/35">
      <div className="dot-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto grid max-w-[1300px] gap-14 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <Reveal><p className="section-label mono">{about.label}</p></Reveal>
          <Reveal delay={.08}><h2 className="section-title mt-6 text-[clamp(3rem,7vw,6.5rem)]">{about.title}</h2></Reveal>
          <Reveal delay={.14}><div className="mt-8 grid gap-3 sm:grid-cols-2">
            {about.facts.map((f) => <div key={f.label} className="card p-5"><p className="mono text-[9px] text-muted">{f.label}</p><p className="mt-2 font-bold">{f.value}</p></div>)}
          </div></Reveal>
        </div>
        <div className="space-y-6">
          {about.paragraphs.map((p, i) => <Reveal key={p} delay={.1 + i * .08}><p className="max-w-2xl text-lg leading-8 text-ink/75">{p}</p></Reveal>)}
          <Reveal delay={.24}><p className="hand -rotate-2 text-3xl text-cherry">made with curiosity & good coffee</p></Reveal>
          <Reveal delay={.28}><div className="card-dark mt-8 p-7 text-white">
            <p className="mono text-[10px] text-rose">A few things that make me, me</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {about.traits.map((t) => <div key={t} className="flex items-start gap-3 border-b border-white/10 pb-3 text-sm text-white/75"><IoHeartOutline className="mt-0.5 text-cherry" />{t}</div>)}
            </div>
          </div></Reveal>
        </div>
      </div>
    </section>
  );
}
