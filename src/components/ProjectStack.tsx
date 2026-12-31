import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data";
import { ProjectVisual } from "./ProjectVisual";

/** Full-width project panels that stack on top of each other while scrolling. */
export function ProjectStack() {
  return (
    <div className="stack">
      {projects.map((project, index) => (
        <Link
          className="stack-card"
          key={project.slug}
          style={{ "--stack-index": index } as CSSProperties}
          to={`/projects/${project.slug}`}
        >
          <div className="stack-copy">
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            <span className="stack-cta">View case study <ArrowUpRight aria-hidden="true" size={18} /></span>
          </div>
          <div className="stack-visual"><ProjectVisual variant={project.visual} /></div>
        </Link>
      ))}
    </div>
  );
}
