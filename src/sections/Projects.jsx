import { projects } from "../data";

export default function Projects() {
  return (
    <>
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title}>
            <img src={`${import.meta.env.BASE_URL}${p.image}`} alt={p.title}
                 loading="lazy" width="400" height="220" />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </>
  );
}
