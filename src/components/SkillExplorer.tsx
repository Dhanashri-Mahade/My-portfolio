import { motion } from "motion/react";
import { useState } from "react";
import { skillGroups } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { TopicIcon } from "./TopicIcon";

export function SkillExplorer() {
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();
  const group = skillGroups[active];

  return (
    <div className="skills">
      <div aria-label="Skill categories" className="skills-menu" role="group">
        {skillGroups.map((item, index) => (
          <button aria-pressed={index === active} key={item.title} onClick={() => setActive(index)} type="button">
            {index === active ? <motion.span className="tab-pill" layoutId="skill-pill" /> : null}
            <TopicIcon name={item.icon} />
            {item.title}
          </button>
        ))}
      </div>
      <ul aria-label={group.title} aria-live="polite" className="skills-cloud">
        {group.skills.map((skill, index) => (
          <motion.li
            animate={{ opacity: 1, scale: 1, y: 0 }}
            initial={reduced ? false : { opacity: 0, scale: 0.9, y: 14 }}
            key={`${group.title}-${skill}`}
            transition={{ delay: index * 0.045, type: "spring", stiffness: 260, damping: 20 }}
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
