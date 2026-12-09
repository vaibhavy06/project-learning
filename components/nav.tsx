"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IoCloseOutline, IoMenuOutline } from "react-icons/io5";
import { navItems } from "@/data/portfolio";
import { useResumeModal } from "@/hooks/useResumeModal";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { openResume } = useResumeModal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = navItems.map((i) => i.id);
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 140) { setActive(ids[i]); break; }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.header initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .7, ease: [0.22,1,0.36,1] }} className={`nav-shell fixed inset-x-0 top-4 z-[100] mx-auto w-[min(1180px,calc(100%-2rem))] rounded-full border ${scrolled ? "nav-solid" : "border-transparent bg-transparent"}`}>
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <button onClick={() => go("home")} className="display text-2xl font-semibold tracking-tight" aria-label="Dhruvi Mittal home">DM<span className="text-cherry">.</span></button>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item, i) => (
              <button key={item.id} onClick={() => go(item.id)} className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition ${active === item.id ? "text-cherry" : "text-ink/65 hover:text-ink"}`}>
                <span className="mono mr-1 text-[9px] text-rose">0{i + 1}</span>{item.label}
                {active === item.id && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cherry" />}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={openResume} className="btn btn-red hidden !min-h-10 !px-5 md:inline-flex">Resume</button>
            <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/60 lg:hidden" aria-label="Toggle menu" aria-expanded={open}>{open ? <IoCloseOutline /> : <IoMenuOutline />}</button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="fixed inset-x-4 top-24 z-[99] rounded-[2rem] border border-line bg-ivory/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
            {navItems.map((item, i) => <button key={item.id} onClick={() => go(item.id)} className="flex w-full items-center justify-between border-b border-line py-4 text-left last:border-0"><span className="display text-3xl">{item.label}</span><span className="mono text-cherry">0{i + 1}</span></button>)}
            <button onClick={() => { setOpen(false); openResume(); }} className="btn btn-red mt-4 w-full">Download resume</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
