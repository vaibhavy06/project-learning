"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { IoArrowForwardOutline, IoCloseOutline, IoLogoGithub } from "react-icons/io5";
import { filters, projects, type Project } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = filter === "All Projects" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="section-pad bg-ivory">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div><Reveal><p className="section-label mono">04 / Selected work</p></Reveal><Reveal delay={.08}><h2 className="section-title mt-5 text-[clamp(3rem,8vw,7rem)]">Selected<br /><span className="italic text-cherry">work.</span></h2></Reveal><Reveal delay={.12}><p className="mt-5 max-w-lg text-ink/60">A collection of ideas, experiments and products brought to life through code.</p></Reveal></div>
          <Reveal delay={.15}><div className="flex flex-wrap gap-2">{filters.map((f) => <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[.12em] transition ${filter === f ? "border-cherry bg-cherry text-white" : "border-line bg-white/60 text-ink/60 hover:border-cherry/50 hover:text-cherry"}`}>{f}</button>)}</div></Reveal>
        </div>
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                layout
                key={p.id}
                role="button"
                aria-label={`Open ${p.title} details`}
                tabIndex={0}
                onClick={() => setSelected(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(p);
                  }
                }}
                className={`project-card card group relative cursor-pointer overflow-hidden text-left ${p.featured ? "md:col-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden ${p.featured ? "h-[430px] md:h-[560px]" : "h-[320px]"}`}>
                  <Image src={p.image} alt={`${p.title} project preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                  <div className="absolute left-5 top-5 flex gap-2"><span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-ink backdrop-blur">{p.category}</span><span className="rounded-full bg-cherry px-3 py-1 font-mono text-[10px] text-white">{p.index}</span></div>
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                    <div><h3 className="display text-4xl md:text-5xl">{p.title}</h3><p className="mt-2 max-w-xl text-sm text-white/70">{p.description}</p></div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:bg-cherry group-hover:text-white"><IoArrowForwardOutline className="text-xl" /></span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[110] grid place-items-center bg-ink/60 p-4 backdrop-blur-md" onClick={() => setSelected(null)}>
            <motion.article initial={{ y: 40, scale: .96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 30, scale: .97, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-ivory p-6 shadow-2xl md:p-10">
              <div className="flex items-start justify-between gap-4"><div><p className="mono text-cherry">{selected.index} / {selected.category}</p><h3 className="display mt-3 text-5xl md:text-6xl">{selected.title}</h3></div><button onClick={() => setSelected(null)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white" aria-label="Close project"><IoCloseOutline className="text-xl" /></button></div>
              <div className="relative mt-7 h-64 overflow-hidden rounded-3xl md:h-96"><Image src={selected.image} alt={`${selected.title} detailed preview`} fill className="object-cover object-top" /></div>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-ink/70">{selected.longDescription}</p>
              <div className="mt-7 flex flex-wrap gap-2">{selected.technologies.map((t) => <span key={t} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-bold">{t}</span>)}</div>
              <div className="mt-8 flex flex-wrap gap-3">
                {selected.live && <a href={selected.live} target="_blank" rel="noreferrer" className="btn btn-red">{selected.liveLabel ?? "Live project"} <IoArrowForwardOutline /></a>}
                {selected.github && <a href={selected.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><IoLogoGithub /> GitHub</a>}
                {!selected.live && !selected.github && <span className="pill">Repository / deployment not publicly listed</span>}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
