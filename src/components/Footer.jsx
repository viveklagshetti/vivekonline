import { profile } from "../data/portfolio";

export default function Footer() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed & built with React</span><a href="#top">Back to top ↑</a></footer>;
}
