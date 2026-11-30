import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section className="section-wrap about-strip" id="about">
          <div><p className="eyebrow">A little about me</p><h2>Engineering with a product mindset.</h2></div>
          <p>I enjoy taking a feature from an idea to a working release. My work spans responsive interfaces, API design and integration, database-backed workflows, debugging and deployment. I’m especially interested in practical automation, developer tools and AI-assisted products.</p>
        </section>
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
