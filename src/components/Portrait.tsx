import { Braces, Server } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { profile } from "../data";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const SPRING = { stiffness: 120, damping: 18 };

export function Portrait() {
  const reduced = usePrefersReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const interactive = finePointer && !reduced;

  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);
  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);
  const chipX = useTransform(x, [-0.5, 0.5], [-14, 14]);
  const chipY = useTransform(y, [-0.5, 0.5], [-14, 14]);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="portrait" onPointerLeave={onLeave} onPointerMove={onMove}>
      <div aria-hidden="true" className="portrait-glow" />
      <motion.figure className="portrait-card" style={{ rotateX, rotateY, transformPerspective: 1000 }}>
        <img alt={profile.name} height={1200} src={profile.photo} width={960} />
        <figcaption>
          <strong>{profile.name}</strong>
          <span><i className="status-dot" /> Open to conversations</span>
        </figcaption>
      </motion.figure>
      <motion.span className="portrait-chip portrait-chip-top" style={{ x: chipX, y: chipY }}>
        <Server aria-hidden="true" size={16} /> Backend
      </motion.span>
      <motion.span className="portrait-chip portrait-chip-side" style={{ x: chipX, y: chipY }}>
        <Braces aria-hidden="true" size={16} /> Full stack
      </motion.span>
    </div>
  );
}
