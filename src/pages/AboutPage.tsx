import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { CodePreview } from "../components/CodePreview";
import { ExperienceAccordion } from "../components/ExperienceAccordion";
import { GithubActivity } from "../components/GithubActivity";
import { InterestStickers } from "../components/InterestStickers";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { Seo } from "../components/Seo";
import { SkillExplorer } from "../components/SkillExplorer";
import { Testimonials } from "../components/Testimonials";
import { education, journey, learning, profile, testimonials } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function AboutPage() {
  const { hash } = useLocation();
  const journeyRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ["start 75%", "end 55%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    document.getElementById(id.startsWith("skill-") ? "skills" : id)?.scrollIntoView();
  }, [hash]);

  return (
    <main>
      <Seo
        description={`${profile.name} is a ${profile.role.toLowerCase()} at ${profile.company} in ${profile.location}. Read about her journey, skills, GitHub activity, and experience.`}
        path="/about"
        title="About"
        type="profile"
      />
      <section className="container about-hero">
        <div>
          <h1>Curious by nature.<br /><span>Engineer by choice.</span></h1>
          <p>
            I’m {profile.name}, a software developer based in {profile.location}. My path from computer engineering
            student to a {profile.role.toLowerCase()} has been shaped by curiosity, hands-on work, and a love for building things that last.
          </p>
          <p>
            I currently work at {profile.company}, where I focus on backend systems, APIs, databases, and the
            deployment details that keep software reliable in production.
          </p>
        </div>
        <CodePreview />
      </section>

      <section className="section container journey">
        <div className="journey-intro">
          <h2>My journey so far</h2>
          <p>A few milestones that brought me here, from the first computer engineering class to production systems.</p>
        </div>
        <div className="journey-list" ref={journeyRef}>
          <div aria-hidden="true" className="journey-track">
            <motion.div style={{ scaleY: reduced ? 1 : lineScale }} />
          </div>
          {journey.map((step) => (
            <Reveal key={step.title}>
              <article className="journey-item">
                <span className="journey-date">{step.date}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeading description="From intern to senior developer, taking on more responsibility with every step." title="Experience" />
        <Reveal><ExperienceAccordion /></Reveal>
      </section>

      <section className="section container" id="skills">
        <SectionHeading description="Tools I use to turn ideas into dependable, useful software." title="Skills and tools" />
        <Reveal><SkillExplorer /></Reveal>
      </section>

      <section className="section container" id="activity">
        <SectionHeading description="Live contribution graphs from my work and personal GitHub accounts." title="Development activity" />
        <GithubActivity />
      </section>

      <section className="section container">
        <SectionHeading description="A foundation in computer engineering and the drive to keep learning." title="Education" />
        <div className="education-list">
          {education.map((item) => (
            <Reveal key={item.title}>
              <article className="education-row">
                <span className="education-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p><strong>{item.detail}</strong>{item.school}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeading description="Going deeper so I can build more reliable and resilient systems." title="What I'm learning next" />
        <div className="learning-grid">
          {learning.map(([title, description], index) => (
            <Reveal delay={index * 0.05} key={title}>
              <article className="learning-card">
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {testimonials.length > 0 ? (
        <section className="section container">
          <SectionHeading
            description="Sample quotes are shown until real coworker and client feedback is added."
            title="What people say"
          />
          <Testimonials />
        </section>
      ) : null}

      <section className="beyond-section container"><InterestStickers /></section>
    </main>
  );
}
