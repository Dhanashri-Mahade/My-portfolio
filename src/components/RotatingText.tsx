import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/**
 * Cycles through phrases. Every phrase is laid out invisibly in the same grid
 * cell, so the tallest one reserves the space and the page never jumps.
 */
export function RotatingText({ phrases, interval = 3200 }: { phrases: string[]; interval?: number }) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % phrases.length), interval);
    return () => window.clearInterval(timer);
  }, [interval, phrases.length, reduced]);

  return (
    <span className="rotating">
      <span className="sr-only">{phrases[0]}</span>
      {phrases.map((phrase) => (
        <span aria-hidden="true" className="rotating-sizer" key={phrase}>{phrase}</span>
      ))}
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          aria-hidden="true"
          className="rotating-active"
          exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          key={index}
          transition={{ duration: 0.35 }}
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
