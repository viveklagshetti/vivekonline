import { ArrowUpRight, Code,Handshake, Mail, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section className="section-wrap section-block contact-section" id="contact">
      <SectionHeading eyebrow="Contact" title="Let’s build something useful." description="Have a role, product idea or engineering problem in mind? Get in touch." />
      <div className="contact-panel">
        <div><p className="contact-kicker">AVAILABLE FOR REMOTE OPPORTUNITIES</p><h3>Open to the next challenge.</h3><p className="contact-copy">I’m interested in full-stack and frontend engineering roles where I can contribute to real products, strengthen my engineering skills and work with a collaborative team.</p></div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}><Mail size={18} /><span>{profile.email}</span><ArrowUpRight size={16} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Handshake size={18} /><span>LinkedIn profile</span><ArrowUpRight size={16} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Code size={18} /><span>GitHub profile</span><ArrowUpRight size={16} /></a>
          <div className="contact-location"><MapPin size={18} /><span>{profile.location}</span></div>
        </div>
      </div>
    </section>
  );
}
