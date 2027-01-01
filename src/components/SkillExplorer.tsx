import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { skillAnchor, skillGroups } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { TopicIcon } from "./TopicIcon";

function indexFromHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id.startsWith("skill-")) return -1;
  return skillGroups.findIndex((group) => skillAnchor(group.title) === id);
}

export function SkillExplorer() {
  const { hash } = useLocation();
  const [active, setActive] = useState(() => Math.max(0, indexFromHash(hash)));
  const reduced = usePrefersReducedMotion();
  const group = skillGroups[active];

  useEffect(() => {
    const next = indexFromHash(hash);
    if (next >= 0) setActive(next);
  }, [hash]);

  return (
    <div className="skills">
      <div aria-label="Skill categories" className="skills-menu" role="group">
        {skillGroups.map((item, index) => (
          <button
            aria-pressed={index === active}
            id={skillAnchor(item.title)}
            key={item.title}
            onClick={() => setActive(index)}
            type="button"
          >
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
