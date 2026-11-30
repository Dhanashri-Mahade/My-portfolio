import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  Code2,
  Coffee,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Send,
  Server,
  Sun,
  X,
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  education,
  experience,
  expertise,
  journey,
  learning,
  profile,
  projects,
  skillGroups,
} from "./data";

function Logo() {
  return (
    <Link aria-label="Dhanashri Mahade home" className="brand" to="/">
      <span aria-hidden="true" className="brand-accent">&gt;</span>
      <span className="brand-name">DM</span>
      <span aria-hidden="true" className="brand-cursor">_</span>
    </Link>
  );
}

function Header() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      console.error("Could not save the selected theme.", error);
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="icon-button mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav aria-label="Main navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <button
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="icon-button theme-button"
            onClick={toggleTheme}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            type="button"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Building reliable software with clean architecture and thoughtful engineering.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">NAVIGATION</span>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">ELSEWHERE</span>
          {profile.github ? (
            <a href={profile.github} rel="noreferrer" target="_blank"><Github size={14} /> GitHub</a>
          ) : null}
          {profile.linkedin ? (
            <a href={profile.linkedin} rel="noreferrer" target="_blank"><Linkedin size={14} /> LinkedIn</a>
          ) : null}
          {profile.email ? (
            <a href={`mailto:${profile.email}`}><Mail size={14} /> Email</a>
          ) : (
            <Link to="/contact"><Mail size={14} /> Get in touch</Link>
          )}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Dhanashri Mahade. All rights reserved.</span>
        <span>Designed with care <Heart aria-label="love" className="footer-heart" size={13} /></span>
      </div>
    </footer>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`section-heading align-${align}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
      <span aria-hidden="true" className="heading-rule" />
    </div>
  );
}

function CodePreview() {
  return (
    <div aria-label="Code editor illustration" className="code-window">
      <div className="window-top">
        <span className="window-dots"><i /><i /><i /></span>
        <span>developer.ts</span>
        <span className="window-top-spacer" />
      </div>
      <div className="code-body">
        <div><span className="code-number">01</span><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {"{"}</div>
        <div><span className="code-number">02</span><span className="code-indent"><span className="syntax-green">name</span>: <span className="syntax-yellow">"Dhanashri Mahade"</span>,</span></div>
        <div><span className="code-number">03</span><span className="code-indent"><span className="syntax-green">role</span>: <span className="syntax-yellow">"Software Developer"</span>,</span></div>
        <div><span className="code-number">04</span><span className="code-indent"><span className="syntax-green">focus</span>: [</span></div>
        <div><span className="code-number">05</span><span className="code-indent code-indent-two"><span className="syntax-yellow">"Backend systems"</span>,</span></div>
        <div><span className="code-number">06</span><span className="code-indent code-indent-two"><span className="syntax-yellow">"Thoughtful software"</span></span></div>
        <div><span className="code-number">07</span><span className="code-indent">],</span></div>
        <div><span className="code-number">08</span><span className="code-indent"><span className="syntax-green">alwaysLearning</span>: <span className="syntax-orange">true</span></span></div>
        <div><span className="code-number">09</span>{"};"}<span className="code-caret">_</span></div>
      </div>
      <div className="code-status"><span><span className="status-dot" /> Available for good ideas</span><span>TypeScript · UTF-8</span></div>
    </div>
  );
}

function ProjectVisual({ variant }: { variant: string }) {
  return (
    <div aria-hidden="true" className={`project-visual visual-${variant}`}>
      <div className="visual-topbar"><i /><i /><i /><span>workspace / overview</span></div>
      {variant === "proctor" ? (
        <div className="proctor-dashboard">
          <div className="visual-side"><b /><i /><i /><i /><i /></div>
          <div className="visual-main">
            <span className="visual-caption">EXAM OVERVIEW</span><b className="visual-dash-title" />
            <div className="visual-stats"><i /><i /><i /></div>
            <div className="visual-chart"><span /><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="visual-lines"><i /><i /><i /></div>
          </div>
        </div>
      ) : variant === "assets" ? (
        <div className="asset-dashboard">
          <div className="asset-card asset-card-wide"><span /><i /><i /><i /></div>
          <div className="asset-card"><span /><i /><i /></div>
          <div className="asset-card"><span /><i /><i /></div>
          <div className="asset-card asset-card-wide asset-chart"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      ) : (
        <div className="community-dashboard">
          <div className="community-post"><b /><i /><i /><i /><span /></div>
          <div className="community-post"><b /><i /><i /><span /></div>
          <div className="community-aside"><i /><i /><i /><i /></div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-card">
      <ProjectVisual variant={project.visual} />
      <div className="project-content">
        <div className="project-meta"><span className="project-category">{project.category}</span><ArrowUpRight size={17} /></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      </div>
    </article>
  );
}

function HomePage() {
  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="availability-pill"><span className="status-dot" /> HI, I'M DHANASHRI</span>
            <h1>Software Developer building <span>reliable backend systems</span> and modern web applications.</h1>
            <p className="hero-description">
              I specialize in backend engineering with FastAPI and Spring Boot, while also working across React,
              databases, Linux servers, and DevOps automation.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">Let&apos;s connect <ArrowUpRight size={16} /></Link>
              <Link className="button button-secondary" to="/projects">Explore my work <ArrowRight size={16} /></Link>
            </div>
            <div className="hero-location"><MapPin size={14} /> Based in {profile.location} <span className="location-separator">·</span> Building for the web</div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <CodePreview />
            <span className="float-chip chip-backend"><Server size={15} /> Backend</span>
            <span className="float-chip chip-code"><Braces size={15} /> Full stack</span>
          </div>
        </div>
        <div className="container hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></div>
      </section>

      <section className="container currently-section">
        <div className="currently-card">
          <div className="currently-icon"><BriefcaseBusiness size={19} /></div>
          <div className="currently-main"><span className="eyebrow">CURRENTLY</span><h2>Software Developer <span>at SiliconMount Tech Services</span></h2></div>
          <div className="currently-detail"><span>BUILDING</span><p>Production applications · Backend APIs · Deployment automation</p></div>
          <div className="currently-detail currently-learning"><span>EXPLORING</span><p>Distributed systems · System design · DevOps</p></div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="WHAT I DO" title="Core expertise" description="I enjoy solving the hard problems behind software that feels simple to use." />
        <div className="expertise-grid">
          {expertise.map((item) => (
            <article className="expertise-card" key={item.title}>
              <span className="expertise-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tag-list">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section">
        <div className="container">
          <div className="section-intro-row">
            <SectionHeading align="left" eyebrow="SELECTED WORK" title="Featured projects" description="A few examples of the systems and experiences I’ve helped bring to life." />
            <Link className="text-link" to="/projects">View all projects <ArrowUpRight size={16} /></Link>
          </div>
          <div className="project-grid">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
        </div>
      </section>

      <section className="section container philosophy-section">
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
      </section>
    </main>
  );
}

function PageIntro({ label, title, description }: { label: string; title: ReactNode; description: string }) {
  return (
    <section className="page-intro container">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function AboutPage() {
  return (
    <main>
      <PageIntro
        label="A LITTLE ABOUT ME"
        title={<>Curious by nature.<br /><span>Engineer by choice.</span></>}
        description="My journey from computer engineering student to software developer has been shaped by curiosity, hands-on work, and a love for building things that last."
      />
      <section className="section container about-journey">
        <SectionHeading eyebrow="THE STORY SO FAR" title="My journey" description="A few milestones that brought me here." />
        <div className="journey-list">
          {journey.map((step, index) => (
            <article className="journey-item" key={step.title}>
              <div className="journey-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <span className="journey-date">{step.date}</span>
              <div className="journey-card"><h3>{step.title}</h3><p>{step.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience-section">
        <div className="container">
          <SectionHeading eyebrow="WHERE I'VE GROWN" title="Professional experience" description="Learning, shipping, and taking on more responsibility with every step." />
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className="experience-card" key={job.title}>
                <div className="experience-icon"><BriefcaseBusiness size={17} /></div>
                <div className="experience-copy"><div className="experience-title-row"><h3>{job.title}</h3><span className="experience-date">{job.period}</span></div><span className="experience-company">{job.company}</span><p>{job.description}</p></div>
                {index === 0 ? <span className="current-role"><i /> CURRENT</span> : null}
              </article>
            ))}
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
              <h3>{item.title}</h3><p className="education-detail">{item.detail}</p><p className="education-school">{item.school}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section">
        <div className="container">
          <SectionHeading eyebrow="MY TOOLKIT" title="Skills & technologies" description="Tools I use to turn ideas into dependable, useful software." />
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-heading"><span className="expertise-icon">{group.icon}</span><h3>{group.title}</h3></div>
                <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container activity-section">
        <SectionHeading eyebrow="ALWAYS IN MOTION" title="Development activity" description="My growth comes from professional work, personal experiments, and steady learning." />
        <div className="activity-grid">
          <article className="activity-card">
            <div className="activity-icon"><BriefcaseBusiness size={18} /></div>
            <span className="eyebrow">PROFESSIONAL DEVELOPMENT</span>
            <h3>Building for the real world</h3>
            <p>Production applications, backend services, deployment automation, and the collaboration that turns good ideas into reliable software.</p>
            <div aria-label="Illustrative activity chart" className="activity-chart">{Array.from({ length: 42 }, (_, index) => <i className={`activity-cell cell-${(index * 7 + 3) % 5}`} key={index} />)}</div>
          </article>
          <article className="activity-card activity-card-personal">
            <div className="activity-icon"><Code2 size={18} /></div>
            <span className="eyebrow">PERSONAL LEARNING & EXPERIMENTS</span>
            <h3>Curiosity after hours</h3>
            <p>Exploring new technologies, learning from small experiments, and following ideas beyond the day-to-day work.</p>
            <div className="activity-focus"><span>Backend architecture</span><span>Linux & DevOps</span><span>System design</span></div>
          </article>
        </div>
      </section>

      <section className="section learning-section">
        <div className="container">
          <SectionHeading eyebrow="WHAT'S NEXT" title="Current learning" description="Continuously deepening my knowledge to build more reliable and resilient systems." />
          <div className="learning-grid">
            {learning.map(([title, description], index) => (
              <article className="learning-card" key={title}><span className="learning-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container beyond-section">
        <div className="beyond-card"><span className="eyebrow">BEYOND CODE</span><h2>A little room for everything else.</h2><p>When I’m away from the keyboard, I enjoy cricket, music, and getting lost in a good story.</p><div className="beyond-interests"><span><Coffee size={15} /> Good conversations</span><span><Heart size={15} /> Music & stories</span><span><ArrowDownRight size={15} /> New perspectives</span></div></div>
      </section>
    </main>
  );
}

function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Professional", "Personal"];
  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <main>
      <PageIntro
        label="SELECTED WORK"
        title={<>Projects built with<br /><span>purpose and care.</span></>}
        description="A collection of professional and personal projects spanning backend engineering, system architecture, and full-stack development."
      />
      <section className="section container projects-page-section">
        <div className="project-stats">
          <div><strong>{projects.filter((project) => project.category === "Professional").length}</strong><span>Professional projects</span></div>
          <div><strong>{projects.filter((project) => project.category === "Personal").length}</strong><span>Personal projects</span></div>
          <div><strong>15<span className="stat-plus">+</span></strong><span>Technologies explored</span></div>
        </div>
        <div aria-label="Filter projects" className="filter-bar">
          {filters.map((item) => <button aria-pressed={filter === item} className={`filter-button ${filter === item ? "active" : ""}`} key={item} onClick={() => setFilter(item)} type="button">{item}</button>)}
        </div>
        <div className="project-grid project-grid-page">{visibleProjects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      </section>
      <section className="section container">
        <SectionHeading eyebrow="HOW I BUILD" title="Good engineering is a practice." description="The details matter, from the first sketch to the last deployment." />
        <div className="process-grid">
          <article><span>01</span><h3>Architecture first</h3><p>Understand the problem and shape a solution that can evolve.</p></article>
          <article><span>02</span><h3>Build with clarity</h3><p>Keep code maintainable, interfaces intuitive, and decisions intentional.</p></article>
          <article><span>03</span><h3>Ship reliably</h3><p>Make deployment and operations part of building great software.</p></article>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!profile.email) {
      setFormMessage("Email delivery is not configured yet. Add your address in src/data.ts to enable this form.");
      return;
    }

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailto;
    setFormMessage("Your email app should open with your message ready to send.");
  }

  const socials: { label: string; description: string; href: string; icon: ReactNode }[] = [
    { label: "GitHub", description: "Explore my code and projects.", href: profile.github, icon: <Github size={19} /> },
    { label: "LinkedIn", description: "Connect with my professional journey.", href: profile.linkedin, icon: <Linkedin size={19} /> },
    { label: "Email", description: profile.email || "Email address to be added.", href: profile.email ? `mailto:${profile.email}` : "", icon: <Mail size={19} /> },
  ];

  return (
    <main>
      <PageIntro
        label="SAY HELLO"
        title={<>Let&apos;s make something<br /><span>meaningful.</span></>}
        description="Have a project idea, a collaboration opportunity, or just want to talk software? I’d be happy to hear from you."
      />
      <section className="section container contact-layout">
        <div className="contact-sidebar">
          <div className="contact-intro"><span className="eyebrow">CONTACT DETAILS</span><h2>Start a conversation.</h2><p>Choose the way that works best for you. I’m always glad to connect with thoughtful people and interesting ideas.</p></div>
          <div className="contact-info-card"><span className="contact-info-icon"><MapPin size={18} /></span><div><span className="footer-label">LOCATION</span><p>{profile.location}</p></div></div>
          {profile.email ? <a className="contact-info-card" href={`mailto:${profile.email}`}><span className="contact-info-icon"><Mail size={18} /></span><div><span className="footer-label">EMAIL</span><p>{profile.email}</p></div><ExternalLink className="contact-external" size={15} /></a> : null}
          <div className="availability-card"><span className="status-dot" /><div><strong>Open to good conversations</strong><p>Professional opportunities, collaborations, and technical discussions.</p></div></div>
          <div className="social-list">{socials.filter((social) => social.href).map((social) => (
            <a className="social-link" href={social.href} key={social.label} rel="noreferrer" target={social.href.startsWith("http") ? "_blank" : undefined}>{social.icon}<span><strong>{social.label}</strong><small>{social.description}</small></span><ArrowUpRight size={15} /></a>
          ))}</div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <span className="eyebrow">SEND A MESSAGE</span><h2>What’s on your mind?</h2>
          <div className="form-row"><label>Full name<input autoComplete="name" name="name" placeholder="Your name" required /></label><label>Email address<input autoComplete="email" name="email" placeholder="you@example.com" required type="email" /></label></div>
          <label>Subject<input name="subject" placeholder="What would you like to discuss?" required /></label>
          <label>Message<textarea name="message" placeholder="A little context goes a long way..." required rows={6} /></label>
          <button className="button button-primary form-submit" type="submit">Prepare message <Send size={15} /></button>
          {formMessage ? <p aria-live="polite" className={`form-message ${profile.email ? "" : "form-message-notice"}`}>{formMessage}</p> : <p className="form-note">Your message opens in your email app so you can review it before sending.</p>}
        </form>
      </section>
    </main>
  );
}

function NotFoundPage() {
  return <main className="not-found container"><span className="eyebrow">404 — NOT FOUND</span><h1>This page wandered off.</h1><p>Let’s get you back to somewhere useful.</p><Link className="button button-primary" to="/">Back home <ArrowRight size={16} /></Link></main>;
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<ProjectsPage />} path="/projects" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<NotFoundPage />} path="*" />
      </Routes>
      <Footer />
    </>
  );
}
