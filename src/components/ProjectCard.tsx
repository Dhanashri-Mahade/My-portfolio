import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data";
import { ProjectVisual } from "./ProjectVisual";
import { SpotlightCard } from "./SpotlightCard";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard as="article" className="project-card">
      <Link to={`/projects/${project.slug}`}>
        <ProjectVisual variant={project.visual} />
        <div className="project-content">
          <div className="project-meta">
            <span className="project-category">{project.category}</span>
            <ArrowUpRight size={17} />
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        </div>
      </Link>
    </SpotlightCard>
  );
}
