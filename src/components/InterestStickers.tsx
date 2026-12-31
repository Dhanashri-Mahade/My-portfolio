import { BookOpen, Coffee, Compass, Music2, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const STICKERS = [
  { label: "Cricket", Icon: Trophy, rotate: -5 },
  { label: "Music", Icon: Music2, rotate: 4 },
  { label: "Good stories", Icon: BookOpen, rotate: -3 },
  { label: "Good conversations", Icon: Coffee, rotate: 5 },
  { label: "New perspectives", Icon: Compass, rotate: -4 },
];

/** Stickers can be thrown around with a mouse. On touch they stay put so scrolling is never blocked. */
export function InterestStickers() {
  const areaRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const draggable = finePointer && !reduced;

  return (
    <div className="beyond" ref={areaRef}>
      <h2>Away from the keyboard</h2>
      <p>I enjoy cricket, music, and getting lost in a good story.{draggable ? " Go ahead, move these around." : ""}</p>
      <ul className={`stickers ${draggable ? "is-draggable" : ""}`}>
        {STICKERS.map(({ label, Icon, rotate }) => (
          <motion.li
            drag={draggable}
            dragConstraints={areaRef}
            dragElastic={0.15}
            key={label}
            style={{ rotate: reduced ? 0 : rotate }}
            whileDrag={{ scale: 1.08, rotate: 0, zIndex: 2 }}
            whileHover={draggable ? { rotate: 0, scale: 1.04 } : undefined}
          >
            <Icon aria-hidden="true" size={20} strokeWidth={1.7} /> {label}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
