"use client";

import { IoLeafOutline, IoChatbubbleEllipsesOutline, IoRocketOutline, IoHeartOutline } from "react-icons/io5";
import resumeData from "@/data/resume-data";
import { Reveal } from "@/components/Reveal";

const icons = [IoLeafOutline, IoRocketOutline, IoChatbubbleEllipsesOutline, IoHeartOutline];

export function Life() {
  const cards = [
    ...resumeData.interests.map((i) => ({ title: i.title, text: i.description })),
    { title: "Delhi, India", text: "Building from a city that moves fast and dreams bigger." },
    { title: "BCA Student", text: "Studying Computer Applications while shipping real products." },
    { title: "Languages", text: "Hindi native · English fluent" },
  ];

  return (
    <section className="section-pad bg-rose/20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><p className="section-label mono">Life outside the terminal</p><h2 className="section-title mt-5 text-[clamp(2.8rem,6vw,5.5rem)]">A little more<br /><span className="italic text-burgundy">than code.</span></h2></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => { const Icon = icons[i % icons.length]; return <Reveal key={c.title} delay={i * .06}><article className="card group h-full p-6 transition hover:-translate-y-1 hover:border-cherry/40"><Icon className="text-3xl text-cherry" /><h3 className="mt-5 text-lg font-bold">{c.title}</h3><p className="mt-2 text-sm leading-6 text-ink/60">{c.text}</p></article></Reveal>; })}
        </div>
      </div>
    </section>
  );
}
