import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section className="section-wrap section-block" id="experience">
      <SectionHeading eyebrow="Career" title="Experience" description="The teams and products I’ve contributed to." />
      <div className="timeline">
        {experience.map((job) => (
          <article className="timeline-item" key={job.company}>
            <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
            <div className="experience-card">
              <div className="experience-topline"><span>{job.period}</span><span>{job.type}</span></div>
              <h3>{job.role}</h3>
              <h4>{job.company}</h4>
              <p className="card-description">{job.summary}</p>
              <ul className="detail-list">{job.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="tag-list">{job.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
