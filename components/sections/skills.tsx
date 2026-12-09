"use client";

import { IoCodeSlashOutline, IoCloudOutline, IoPhonePortraitOutline, IoServerOutline, IoSparklesOutline } from "react-icons/io5";
import { skills } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const icons = { layout: IoCodeSlashOutline, server: IoServerOutline, smartphone: IoPhonePortraitOutline, sparkles: IoSparklesOutline, cloud: IoCloudOutline } as const;

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-burgundy text-ivory">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        <Reveal><p className="mono text-blush">05 / Toolkit</p><h2 className="section-title mt-5 text-[clamp(3rem,7vw,6.5rem)] text-white">My creative<br /><span className="italic text-blush">toolkit.</span></h2></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {skills.map((s, i) => { const Icon = icons[s.icon]; return <Reveal key={s.title} delay={i * .06}><article className="card-dark group h-full p-6 transition hover:-translate-y-2 hover:border-cherry"><Icon className="text-3xl text-cherry" /><h3 className="mt-5 font-bold">{s.title}</h3><div className="mt-4 flex flex-wrap gap-2">{s.items.map((x) => <span key={x} className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/60">{x}</span>)}</div></article></Reveal>; })}
        </div>
      </div>
    </section>
  );
}
