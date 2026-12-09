"use client";

import { IoHeartOutline } from "react-icons/io5";
import { socials } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line bg-blush/40 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div><p className="display text-3xl">Dhruvi Mittal</p><p className="mt-2 text-sm text-ink/55">Made with love & a little too much coffee <IoHeartOutline className="inline text-cherry" /></p></div>
        <div className="flex flex-wrap justify-center gap-5">{socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-line text-xs font-bold uppercase tracking-[.14em]">{s.label}</a>)}</div>
        <p className="mono text-[10px] text-muted">© 2026 Dhruvi Mittal</p>
      </div>
    </footer>
  );
}
