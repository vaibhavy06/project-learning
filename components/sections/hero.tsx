"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { IoArrowDownOutline, IoLocationOutline } from "react-icons/io5";
import { profile } from "@/data/portfolio";
import { useResumeModal } from "@/hooks/useResumeModal";
import { Reveal } from "@/components/Reveal";

const roles = ["Full-Stack Developer", "AI Engineer", "Co-Founder", "Product Builder"];

export function Hero() {
  const { openResume } = useResumeModal();
  const reduce = useReducedMotion();
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28">
      <div className="dot-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-blush blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-[34rem] w-[34rem] rounded-full bg-cherry/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
        <div className="max-w-3xl">
          <Reveal><div className="pill mb-8"><span className="h-2 w-2 rounded-full bg-cherry" />{profile.availability}</div></Reveal>
          <Reveal delay={.08}><p className="mono mb-5 text-cherry">{profile.eyebrow}</p></Reveal>
          <h1 className="display text-[clamp(3.6rem,9vw,8.5rem)] font-medium leading-[.82] tracking-[-.06em]">
            <Reveal as="span" className="block" delay={.12} y={50}>Hello,</Reveal>
            <Reveal as="span" className="block" delay={.2} y={50}><span className="italic text-burgundy">I’m Dhruvi.</span></Reveal>
          </h1>
          <Reveal delay={.28}><p className="mt-7 max-w-xl text-lg leading-8 text-ink/70 md:text-xl">Building software that solves real problems — from intelligent products to thoughtful digital experiences.</p></Reveal>
          <Reveal delay={.34}><div className="mt-5 flex flex-wrap gap-2">{roles.map((r) => <span key={r} className="rounded-full border border-line bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[.12em] text-ink/65">{r}</span>)}</div></Reveal>
          <Reveal delay={.4}><div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn btn-red">Explore my work <IoArrowDownOutline /></a>
            <a href="#contact" className="btn btn-ghost">Let’s connect</a>
            <button onClick={openResume} className="link-line text-sm font-bold uppercase tracking-[.12em]">Download resume</button>
          </div></Reveal>
          <Reveal delay={.46}><div className="mt-12 flex items-center gap-3 text-sm text-ink/55"><IoLocationOutline className="text-cherry" /> Delhi, India · BCA student · Co-Founder, Shudveta</div></Reveal>
        </div>
        <Reveal delay={.25} className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-5 rounded-[2.6rem] border border-rose/50" />
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blush" />
          <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-[2rem] bg-cherry/10" />
          <motion.div animate={reduce ? {} : { y: [0,-10,0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative overflow-hidden rounded-[2.2rem] border border-white/70 shadow-[0_45px_100px_-45px_rgba(100,27,50,.65)]">
            <Image src={profile.portrait} alt="Dhruvi Mittal portrait" width={1000} height={1502} priority sizes="(max-width: 1024px) 100vw, 520px" className="h-[620px] w-full object-cover object-top lg:h-[720px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/35 via-transparent to-transparent" />
          </motion.div>
          <div className="hand absolute -left-5 top-8 rotate-[-8deg] rounded-2xl bg-white/85 px-4 py-2 text-2xl text-cherry shadow-lg backdrop-blur">that’s me!</div>
          <div className="card absolute -right-4 bottom-20 hidden w-52 p-4 sm:block"><p className="mono text-[9px] text-muted">Currently</p><p className="mt-1 text-sm font-bold leading-5">Building products at Shudveta & studying BCA</p></div>
          <div className="absolute -bottom-5 right-10 rounded-full bg-cherry px-4 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-white shadow-lg">hello, world</div>
        </Reveal>
      </div>
    </section>
  );
}
