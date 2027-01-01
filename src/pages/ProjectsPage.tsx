import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PageIntro } from "../components/PageIntro";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { Seo } from "../components/Seo";
import { profile, projects } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const reduced = usePrefersReducedMotion();
  const filters = ["All", "Professional", "Personal"];
  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <main>
      <Seo
        description={`Professional and personal projects by ${profile.name}, covering backend engineering, APIs, databases, and full-stack development.`}
        path="/projects"
        title="Projects"
      />
      <PageIntro
        title={<>Projects built with<br /><span>purpose and care.</span></>}
        description="A collection of professional and personal projects spanning backend engineering, system architecture, and full-stack development."
      />
      <section className="section container">
        <div aria-label="Filter projects" className="filter-bar">
          {filters.map((item) => (
            <button aria-pressed={filter === item} className={`filter-button ${filter === item ? "active" : ""}`} key={item} onClick={() => setFilter(item)} type="button">
              {filter === item ? <motion.span className="tab-pill" layoutId="project-filter-pill" /> : null}
              {item} <small>{item === "All" ? projects.length : projects.filter((project) => project.category === item).length}</small>
            </button>
          ))}
        </div>
        <div className="project-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="project-cell"
                exit={reduced ? undefined : { opacity: 0, y: 8 }}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                key={project.slug}
                layout={!reduced}
                transition={{ duration: 0.22 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
      <section className="band">
        <div className="container">
          <SectionHeading title="Good engineering is a practice." description="The details matter, from the first sketch to the last deployment." />
          <div className="process-grid">
            <article><span>01</span><h3>Architecture first</h3><p>Understand the problem and shape a solution that can evolve.</p></article>
            <article><span>02</span><h3>Build with clarity</h3><p>Keep code maintainable, interfaces intuitive, and decisions intentional.</p></article>
            <article><span>03</span><h3>Ship reliably</h3><p>Make deployment and operations part of building great software.</p></article>
          </div>
        </div>
      </section>
    </main>
  );
}
