import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="band colo" id="contact">
      <div className="ch">Epilogue</div>
      <h2>Let’s write the next chapter.</h2>
      <p>
        I’m looking for new-grad software engineering roles. If you’re building something interesting,
        I’d like to hear about it.
      </p>
      <div className="btns">
        <a className="btn solid" href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        {site.linkedin && (
          <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        )}
        {site.sweresume && (
          <a className="btn" href={site.sweresume} target="_blank" rel="noreferrer">Software Resume ↗</a>
        )}
        {site.airesume && (
          <a className="btn" href={site.airesume} target="_blank" rel="noreferrer">AI/ML Resume ↗</a>
        )}
      </div>
      {site.email && <p className="mail">{site.email}</p>}
      <small>
        © {new Date().getFullYear()} {site.name} · Set in DM Serif Display &amp; Source Serif
      </small>
    </footer>
  );
}
