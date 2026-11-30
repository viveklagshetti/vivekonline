import { ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="section-wrap section-block" id="projects">
      <SectionHeading eyebrow="Selected work" title="Projects" description="Two projects I’ve built and want to put forward. No filler projects or placeholder repositories." />
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card project-${project.accent}`} key={project.name}>
            <div className="project-card-head">
              <span className="project-number">{project.number} / PROJECT</span>
              <span className="project-icon"><Layers3 size={21} /></span>
            </div>
            <p className="project-category">{project.category}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
              {project.label} <ArrowUpRight size={17} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
