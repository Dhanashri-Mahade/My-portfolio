import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Portrait } from "../components/Portrait";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { SpotlightCard } from "../components/SpotlightCard";
import { currently, expertise, profile, projects, technologyCount, yearsOfExperience } from "../data";
import { useCountUp } from "../hooks/useCountUp";
import { useGithubContributions } from "../hooks/useGithubContributions";

function StatCard({ label, value, suffix = "" }: { label: string; value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(value, active);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setActive(true);
    }, { threshold: 0.2 });
    observer.observe(node);
    if (node.getBoundingClientRect().top < window.innerHeight) setActive(true);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stat-card" ref={ref}>
      <strong>{count}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

export function HomePage() {
  const github = useGithubContributions();
  const contributions = (github.work?.total ?? 0) + (github.personal?.total ?? 0);

  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="availability-pill"><span className="status-dot" /> HI, I'M {profile.firstName.toUpperCase()}</span>
            <h1>Software Developer building <span>reliable backend systems</span> and modern web applications.</h1>
            <p className="hero-description">
              I specialize in backend engineering with FastAPI and Spring Boot, while also working across React,
              databases, Linux servers, and DevOps automation.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">Let&apos;s connect <ArrowUpRight size={16} /></Link>
              <Link className="button button-secondary" to="/projects">Explore my work <ArrowRight size={16} /></Link>
              <a className="button button-secondary" href={profile.resumeUrl} rel="noreferrer" target="_blank">View resume <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-location"><MapPin size={14} /> Based in {profile.location} <span className="location-separator">·</span> Building for the web</div>
          </div>
          <Portrait />
        </div>
        <div className="container hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></div>
      </section>

      <section className="container stats-strip">
        <div className="stats-grid">
          <StatCard label="Years of experience" suffix="+" value={yearsOfExperience()} />
          <StatCard label="Featured projects" value={projects.length} />
          <StatCard label="Technologies" suffix="+" value={technologyCount} />
          <StatCard label="GitHub contributions" value={contributions || 0} />
        </div>
      </section>

      <section className="container currently-section">
        <Reveal>
          <div className="currently-card">
            <div className="currently-icon"><BriefcaseBusiness size={19} /></div>
            <div className="currently-main"><span className="eyebrow">CURRENTLY</span><h2>{currently.title} <span>at {currently.company}</span></h2></div>
            <div className="currently-detail"><span>BUILDING</span><p>{currently.building}</p></div>
            <div className="currently-detail currently-learning"><span>EXPLORING</span><p>{currently.exploring}</p></div>
          </div>
        </Reveal>
      </section>

      <section className="section container">
        <Reveal>
          <SectionHeading eyebrow="WHAT I DO" title="Core expertise" description="I enjoy solving the hard problems behind software that feels simple to use." />
        </Reveal>
        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <Reveal className={item.featured ? "expertise-featured" : undefined} delay={index * 0.05} key={item.title}>
              <SpotlightCard as="article" className={`expertise-card ${item.featured ? "is-featured" : ""}`}>
                <span className="expertise-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tag-list">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="section-intro-row">
            <SectionHeading align="left" eyebrow="SELECTED WORK" title="Featured projects" description="A few examples of the systems and experiences I've helped bring to life." />
            <Link className="text-link" to="/projects">View all projects <ArrowUpRight size={16} /></Link>
          </div>
          <div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        </div>
      </section>

      <section className="section container philosophy-section">
        <Reveal>
          <div className="philosophy-card">
            <span className="eyebrow">A THOUGHTFUL APPROACH</span>
            <span aria-hidden="true" className="quote-mark">“</span>
            <h2>How I think as an engineer</h2>
            <p>
              Good software is more than code. It starts with understanding the problem, then shaping a reliable,
              maintainable solution that makes life a little easier for the people who use it.
            </p>
            <Link className="text-link" to="/about">A little more about me <ArrowRight size={15} /></Link>
          </div>
        </Reveal>
      </section>

      <section className="cta-section container">
        <Reveal>
          <div className="cta-card">
            <div>
              <span className="eyebrow">LET'S TALK</span>
              <h2>Have an idea worth building?</h2>
              <p>I’m glad to talk about backend systems, collaborations, or a product that needs careful engineering.</p>
            </div>
            <div className="cta-actions">
              <Link className="button button-primary" to="/contact">Start a conversation <ArrowUpRight size={16} /></Link>
              <a className="button button-secondary" href={profile.resumeUrl} rel="noreferrer" target="_blank">View resume</a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
