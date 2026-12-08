import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { site } from "../data/site";
import ProjectShot from "./ProjectShot";

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips">
      {items.map((s) => (
        <span key={s}>{s}</span>
      ))}
    </div>
  );
}

export default function Works() {
  return (
    <section className="band works" id="works">
      <span className="corner" />
      <div className="wrap">
        <div className="ch">Chapter II</div>
        <div className="head">
          <h2>Selected Works.</h2>
          <a href={site.github} target="_blank" rel="noreferrer">View all on GitHub →</a>
        </div>
        <div className="grid">
          {projects.map((p) => (
            <article className="card" key={p.id}>
              <Link to={`/projects/${p.id}`} tabIndex={-1}>
                <ProjectShot kind={p.shot} />
              </Link>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <Chips items={p.stack} />
              <div className="links">
                <Link to={`/projects/${p.id}`}>View case study →</Link>
                <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
