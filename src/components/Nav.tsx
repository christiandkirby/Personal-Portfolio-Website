import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className={`nav${open ? " open" : ""}`}>
      <div className="nav-inner">
        <Link className="logo" to="/" onClick={close}>
          {site.short}
        </Link>
        <ul>
          <li><Link to="/#works" onClick={close}>Projects</Link></li>
          <li><Link to="/#about" onClick={close}>About</Link></li>
          <li><Link to="/#notes" onClick={close}>Notes</Link></li>
          <li className="ext"><a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
          {site.linkedin && (
            <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
          )}
          {site.sweresume && (
            <li><a href={site.sweresume} target="_blank" rel="noreferrer">SWE Resume ↗</a></li>
          )}
          {site.airesume && (
            <li><a href={site.airesume} target="_blank" rel="noreferrer">AI/ML Resume ↗</a></li>
          )}
        </ul>
        <button
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="26" height="20" viewBox="0 0 26 20">
            <path d="M1 2h24M1 10h24M1 18h24" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </button>
      </div>
    </nav>
  );
}