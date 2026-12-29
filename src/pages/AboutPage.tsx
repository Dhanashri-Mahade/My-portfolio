import { ArrowDownRight, BriefcaseBusiness, Coffee, GraduationCap, Heart, Music2 } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { CodePreview } from "../components/CodePreview";
import { GithubActivity } from "../components/GithubActivity";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { education, experience, journey, learning, profile, skillGroups } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function AboutPage() {
  const [openRole, setOpenRole] = useState(0);
  const [skillTab, setSkillTab] = useState(skillGroups[0].title);
  const journeyRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ["start 80%", "end 40%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const activeSkills = skillGroups.find((group) => group.title === skillTab) ?? skillGroups[0];

  return (
    <main>
      <section className="container about-hero">
        <div>
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <h1>Curious by nature.<br /><span>Engineer by choice.</span></h1>
          <p>
            I’m {profile.name}, a software developer based in {profile.location}. My path from computer engineering
            student to a {profile.role.toLowerCase()} has been shaped by curiosity, hands-on work, and a love for building things that last.
          </p>
          <p>
            I currently work at {profile.company}, where I focus on backend systems, APIs, databases, and the
            deployment details that keep software reliable in production.
          </p>
          <div className="about-facts">
            <span>{profile.role}</span>
            <span>{profile.company}</span>
            <span>{profile.location}</span>
          </div>
        </div>
        <CodePreview />
      </section>

      <section className="section container">
        <SectionHeading eyebrow="THE STORY SO FAR" title="My journey" description="A few milestones that brought me here." />
        <div className="journey-list" ref={journeyRef}>
          <motion.div className="journey-line" style={{ scaleY: reduced ? 1 : lineScale }} />
          {journey.map((step, index) => (
            <Reveal key={step.title}>
              <article className="journey-item">
                <span className="journey-date">{step.date}</span>
                <div className="journey-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                <div className="journey-card"><h3>{step.title}</h3><p>{step.description}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionHeading eyebrow="WHERE I'VE GROWN" title="Professional experience" description="Learning, shipping, and taking on more responsibility with every step." />
          <div className="experience-summary">
            <span className="eyebrow">GROWTH</span>
            <h3>Intern → Junior Developer → Senior Developer</h3>
            <p>Building production applications from development to deployment.</p>
          </div>
          <div className="experience-list">
            {experience.map((job, index) => {
              const open = openRole === index;
              return (
                <button className="experience-card" key={job.title} onClick={() => setOpenRole(open ? -1 : index)} type="button">
                  <div className="experience-icon"><BriefcaseBusiness size={17} /></div>
                  <div className="experience-copy">
                    <div className="experience-title-row">
                      <h3>{job.title}</h3>
                      <span className="experience-date">{job.period}</span>
                    </div>
                    <span className="experience-company">{job.company}</span>
                    <p>{job.description}</p>
                    {open ? (
                      <ul className="experience-points">
                        {job.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    ) : null}
                  </div>
                  {index === 0 ? <span className="current-role"><i /> CURRENT</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="THE FOUNDATION" title="Education" description="A foundation in computer engineering and the drive to keep learning." />
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.title}>
              <span className="education-icon"><GraduationCap size={19} /></span>
              <span className="education-period">{item.period}</span>
              <h3>{item.title}</h3>
              <p className="education-detail">{item.detail}</p>
              <p className="education-school">{item.school}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionHeading eyebrow="MY TOOLKIT" title="Skills & technologies" description="Tools I use to turn ideas into dependable, useful software." />
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {skillGroups.map((group) => (
              <button
                aria-selected={skillTab === group.title}
                className={`skill-tab ${skillTab === group.title ? "active" : ""}`}
                key={group.title}
                onClick={() => setSkillTab(group.title)}
                role="tab"
                type="button"
              >
                {group.title}
              </button>
            ))}
          </div>
          <div className="skill-panel">
            <h3>{activeSkills.title}</h3>
            <div className="tag-list">
              {activeSkills.skills.map((skill, index) => (
                <motion.span
                  animate={{ opacity: 1, y: 0 }}
                  className="tag"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  key={`${activeSkills.title}-${skill}`}
                  transition={{ delay: index * 0.04 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="ALWAYS IN MOTION" title="Development activity" description="Live contribution graphs from my work and personal GitHub accounts." />
        <GithubActivity />
      </section>

      <section className="band">
        <div className="container">
          <SectionHeading eyebrow="WHAT'S NEXT" title="Current learning" description="Continuously deepening my knowledge to build more reliable and resilient systems." />
          <div className="learning-grid">
            {learning.map(([title, description], index) => (
              <article className="learning-card" key={title}>
                <span className="learning-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="beyond-section container">
        <div className="beyond-card">
          <span className="eyebrow">BEYOND CODE</span>
          <h2>A little room for everything else.</h2>
          <p>When I’m away from the keyboard, I enjoy cricket, music, and getting lost in a good story.</p>
          <div className="beyond-interests">
            <span><Coffee size={15} /> Good conversations</span>
            <span><Music2 size={15} /> Music & stories</span>
            <span><Heart size={15} /> Cricket</span>
            <span><ArrowDownRight size={15} /> New perspectives</span>
          </div>
        </div>
      </section>
    </main>
  );
}
