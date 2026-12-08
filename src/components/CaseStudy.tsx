import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectShot from "./ProjectShot";
import { Chips } from "./Works";

export default function CaseStudy() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const p = projects[index];

  useEffect(() => {
    if (p) document.title = `${p.title} — CK`;
    return () => {
      document.title = "Christian Kirby — Software Engineer";
    };
  }, [p]);

  if (!p) return <Navigate to="/#works" replace />;
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="band case">
      <span className="corner" />
      <div className="case-inner">
        <Link className="back" to="/#works">← Back to projects</Link>
        <div className="case-top">
          <div>
            <div className="ch">Case study {index + 1} of {projects.length}</div>
            <h2>{p.title}</h2>
            <p className="sub">{p.summary}</p>
            <Chips items={p.stack} />
            <div className="btns">
              <a className="btn solid flat" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              {p.live && (
                <a className="btn" href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>
              )}
            </div>
          </div>
          <ProjectShot kind={p.shot} />
        </div>

        <div className="split">
          <div>
            <h3>The problem</h3>
            <p>{p.problem}</p>
            <h3>The solution</h3>
            <p>{p.solution}</p>
          </div>
          <div>
            <h3>Architecture</h3>
            <div className="arch">
              {p.architecture.map((a, i) => (
                <span className="arch-step" key={a.label}>
                  {i > 0 && <i>→</i>}
                  <span className="node">
                    {a.label}
                    <small>{a.detail}</small>
                  </span>
                </span>
              ))}
            </div>
            <h3 className="mt">What I did</h3>
            <ul>
              {p.role.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="next">
          <Link className="back" to={`/projects/${next.id}`}>Next: {next.title} →</Link>
        </div>
      </div>
    </article>
  );
}
