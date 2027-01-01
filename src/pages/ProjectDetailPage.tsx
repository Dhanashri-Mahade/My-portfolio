import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ProjectVisual } from "../components/ProjectVisual";
import { Seo } from "../components/Seo";
import { projects } from "../data";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="not-found container">
        <Seo description="This project is not listed on the portfolio." path={`/projects/${slug ?? ""}`} title="Project not found" />
        <span className="eyebrow">PROJECT NOT FOUND</span>
        <h1>That project isn’t listed yet.</h1>
        <p>You can browse the current work and come back later.</p>
        <Link className="button button-primary" to="/projects">Back to projects</Link>
      </main>
    );
  }

  return (
    <main>
      <Seo description={project.summary} path={`/projects/${project.slug}`} title={project.title} />
      <section className="container detail-hero">
        <Link className="text-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
        <span className="project-category">{project.category}</span>
        <h1>{project.title}</h1>
        <p className="hero-description">{project.summary}</p>
        <div className="tag-list" style={{ marginTop: 16 }}>{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      </section>
      <section className="container detail-layout">
        <div>
          <ProjectVisual variant={project.visual} />
          <article className="detail-block" style={{ marginTop: 14 }}>
            <h2>Overview</h2>
            <p>{project.overview}</p>
          </article>
          <article className="detail-block">
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </article>
          <article className="detail-block">
            <h2>My contribution</h2>
            <ul>{project.contribution.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="detail-block">
            <h2>Challenges & learnings</h2>
            <p>{project.challenges}</p>
            <p>{project.learnings}</p>
          </article>
        </div>
        <aside>
          <article className="detail-block">
            <h2>Architecture</h2>
            <div className="arch-flow">{project.architecture.map((item) => <span key={item}>{item}</span>)}</div>
          </article>
          <article className="detail-block">
            <h2>Tech stack</h2>
            <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          </article>
          <Link className="button button-primary" style={{ marginTop: 14, width: "100%" }} to="/contact">
            Discuss a similar project <ArrowUpRight size={16} />
          </Link>
        </aside>
      </section>
    </main>
  );
}
