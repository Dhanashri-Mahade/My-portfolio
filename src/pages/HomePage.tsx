import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ExpertisePanels } from "../components/ExpertisePanels";
import { GlanceBento } from "../components/GlanceBento";
import { Portrait } from "../components/Portrait";
import { ProjectStack } from "../components/ProjectStack";
import { Reveal } from "../components/Reveal";
import { RotatingText } from "../components/RotatingText";
import { ScrollStatement } from "../components/ScrollStatement";
import { SectionHeading } from "../components/SectionHeading";
import { Seo } from "../components/Seo";
import { TechMarquee } from "../components/TechMarquee";
import { profile } from "../data";

const BUILDS = ["reliable backend systems.", "modern web applications.", "clean, secure APIs.", "automated deployments."];

export function HomePage() {
  return (
    <main>
      <Seo
        description={`${profile.name} is a ${profile.role.toLowerCase()} in ${profile.location}. She builds backend systems with FastAPI, Flask, and Spring Boot, plus React apps, databases, and Linux deployments.`}
        path="/"
        title={profile.name}
      />
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-hello">Hi, I&apos;m {profile.firstName}, a {profile.role.toLowerCase()}.</p>
            <h1>I build <RotatingText phrases={BUILDS} /></h1>
            <p className="hero-description">
              I specialize in backend engineering with FastAPI and Spring Boot, while also working across React,
              databases, Linux servers, and DevOps automation.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">Let&apos;s connect <ArrowUpRight size={16} /></Link>
              <Link className="button button-secondary" to="/projects">Explore my work <ArrowRight size={16} /></Link>
              <Link className="text-link" to="/resume">View resume <ArrowUpRight size={16} /></Link>
            </div>
            <div className="hero-location"><MapPin size={15} /> Based in {profile.location}</div>
          </div>
          <Portrait />
        </div>
      </section>

      <TechMarquee />

      <section className="section container">
        <SectionHeading description="Where I work, what I am learning, and how active I have been lately." title="At a glance" />
        <GlanceBento />
      </section>

      <section className="section container">
        <SectionHeading description="I enjoy solving the hard problems behind software that feels simple to use." title="What I do best" />
        <Reveal><ExpertisePanels /></Reveal>
      </section>

      <section className="section container">
        <SectionHeading
          action={<Link className="text-link" to="/projects">View all projects <ArrowUpRight size={16} /></Link>}
          description="A few examples of the systems and experiences I've helped bring to life."
          title="Featured projects"
        />
        <ProjectStack />
      </section>

      <section className="section container">
        <ScrollStatement text="Good software is more than code. It starts with understanding the problem, then shaping a reliable, maintainable solution that makes life a little easier for the people who use it." />
        <Link className="text-link statement-link" to="/about">A little more about me <ArrowRight size={16} /></Link>
      </section>

      <section className="cta-section container">
        <Reveal>
          <div className="cta-card">
            <h2>Have an idea worth building?</h2>
            <p>I’m glad to talk about backend systems, collaborations, or a product that needs careful engineering.</p>
            <Link className="button cta-button" to="/contact">Start a conversation <ArrowUpRight size={18} /></Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
