import { skills } from "../data";

export default function Skills() {
  return (
    <>
      <h2>Skills</h2>
      <ul className="tags">{skills.map((s) => <li key={s}>{s}</li>)}</ul>
    </>
  );
}
