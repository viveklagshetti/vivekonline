import { ArrowDown, ArrowUpRight, Handshake, Code } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-copy">
        <div className="availability"><span className="availability-dot" /> Open to meaningful opportunities</div>
        <p className="hero-intro">Hello, I’m</p>
        <h1>{profile.name}<span className="name-period">.</span></h1>
        <p className="hero-role">{profile.role} <span>·</span> MERN Stack Developer</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>Get in touch</a>
        </div>
        <div className="social-row">
          <a href={profile.github} target="_blank" rel="noreferrer"><Code size={17} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Handshake size={17} /> LinkedIn</a>
          <span className="location-label">{profile.location}</span>
        </div>
      </div>
      <div className="hero-aside">
        <div className="code-card">
          <div className="code-card-top"><span /><span /><span /><small>developer.profile</small></div>
          <div className="code-content">
            <p><span className="code-purple">const</span> developer = {"{"}</p>
            <p className="code-indent"><span className="code-key">focus</span>: <span className="code-green">"Full Stack"</span>,</p>
            <p className="code-indent"><span className="code-key">frontend</span>: <span className="code-green">"React"</span>,</p>
            <p className="code-indent"><span className="code-key">backend</span>: <span className="code-green">"Node.js"</span>,</p>
            <p className="code-indent"><span className="code-key">database</span>: <span className="code-green">"MongoDB"</span>,</p>
            <p className="code-indent"><span className="code-key">mindset</span>: <span className="code-green">"Build · Learn · Improve"</span></p>
            <p>{"}"}</p>
          </div>
          <div className="code-card-footer"><span className="status-dot" /> Currently building and learning</div>
        </div>
        <div className="experience-chip"><strong>{profile.experience}</strong><span>Professional experience</span></div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
    </section>
  );
}
