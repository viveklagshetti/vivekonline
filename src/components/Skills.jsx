import { Code2, Database, GitBranch, Server } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { skills } from "../data/portfolio";

const icons = [Code2, Server, Database, GitBranch];

export default function Skills() {
  return (
    <section className="section-wrap section-block" id="skills">
      <SectionHeading eyebrow="Technical toolkit" title="Skills & technologies" description="Tools and technologies I’ve worked with across frontend, backend and deployment." />
      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index];
          return (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-title"><span><Icon size={19} /></span><h3>{group.title}</h3></div>
              <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
