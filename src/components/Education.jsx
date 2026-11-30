import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="section-wrap section-block" id="education">
      <SectionHeading eyebrow="Academic background" title="Education" />
      <div className="education-grid">
        {education.map((item) => (
          <article className="education-card" key={item.qualification}>
            <span className="education-icon"><GraduationCap size={21} /></span>
            <div><h3>{item.qualification}</h3><p>{item.institution}</p><span>{item.note}</span></div>
          </article>
        ))}
      </div>
    </section>
  );
}
