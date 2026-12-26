import { lazy } from "react";
import LazySection from "./LazySection";
import { profile } from "./data";

const Projects = lazy(() => import("./sections/Projects"));
const Skills = lazy(() => import("./sections/Skills"));
const Resume = lazy(() => import("./sections/Resume"));
const Contact = lazy(() => import("./sections/Contact"));

const links = ["about", "projects", "skills", "resume", "contact"];

export default function App() {
  return (
    <>
      <nav>
        {links.map((id) => <a key={id} href={`#${id}`}>{id}</a>)}
      </nav>
      <header>
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
      </header>
      <main>
        <section id="about">
          <h2>About Me</h2>
          <p>{profile.about}</p>
        </section>
        <LazySection id="projects"><Projects /></LazySection>
        <LazySection id="skills"><Skills /></LazySection>
        <LazySection id="resume"><Resume /></LazySection>
        <LazySection id="contact"><Contact /></LazySection>
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
