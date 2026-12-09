"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IoArrowUpOutline } from "react-icons/io5";

export function SiteChrome() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setProgress(p);
      setShowTop(window.scrollY > 700);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden />
      <Cursor />
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 18, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.85 }}
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
            className="back-top btn btn-red !min-h-12 !w-12 !rounded-full !p-0"
            aria-label="Back to top"
          >
            <IoArrowUpOutline className="text-lg" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function Cursor() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setActive(Boolean((e.target as HTMLElement | null)?.closest("a,button,[data-hover]")));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce]);

  return (
    <>
      <div className="cursor-dot" style={{ left: pos.x, top: pos.y }} aria-hidden />
      <div className={`cursor-ring ${active ? "is-active" : ""}`} style={{ left: pos.x, top: pos.y }} aria-hidden />
    </>
  );
}
