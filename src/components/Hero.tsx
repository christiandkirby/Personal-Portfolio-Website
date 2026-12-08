import { Link } from "react-router-dom";

const books: { color: string; h: number }[] = [
  { color: "#1d2f55", h: 60 },
  { color: "#b3343a", h: 54 },
  { color: "#2f5287", h: 58 },
  { color: "#1d2f55", h: 50 },
  { color: "#b3343a", h: 62 },
];

function BookStack() {
  let y = 420;
  return (
    <svg viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <linearGradient id="pg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fbf3e2" />
          <stop offset="1" stopColor="#d9c8a6" />
        </linearGradient>
        <pattern id="lines" width="6" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 3.5h6" stroke="#c9b48c" strokeWidth=".7" />
        </pattern>
      </defs>
      <circle cx="350" cy="230" r="220" fill="#f1e4c8" />
      <path d="M0 500 L500 300 L500 500Z" fill="#b3343a" />
      <path d="M150 500 L500 380 L500 500Z" fill="#1d2f55" />
      {books.map((b, i) => {
        const x = 150 + (i % 2 ? 22 : 0) - i * 4;
        const w = 300 - i * 10;
        y -= b.h;
        return (
          <g key={i} className="bk" style={{ animationDelay: `${i * 0.12}s` }}>
            <rect x={x} y={y} width={w} height={b.h} rx="4" fill={b.color} />
            <rect x={x + 14} y={y + 6} width={w - 14} height={b.h - 12} fill="url(#pg)" />
            <rect x={x + 14} y={y + 6} width={w - 14} height={b.h - 12} fill="url(#lines)" />
            <rect x={x} y={y} width="22" height={b.h} rx="4" fill={b.color} />
            <rect x={x + 4} y={y + b.h / 2 - 2} width="14" height="4" fill="#d4a64a" />
          </g>
        );
      })}
      <path d="M95 92c10-30 30-46 58-48" stroke="#d4a64a" fill="none" strokeWidth="1.4" />
      <circle cx="153" cy="44" r="3" fill="#d4a64a" />
    </svg>
  );
}

export default function Hero() {
  return (
    <header className="band cover" id="top">
      <div className="wrap">
        <div>
          <div className="ch">Chapter I</div>
          <h1>Hi, I’m Christian Kirby.</h1>
          <div className="tag">Software Engineer. Builder. Lifelong Learner.</div>
          <svg className="flour" viewBox="0 0 150 12" aria-hidden="true">
            <path d="M0 6h66M84 6h66" stroke="#d4a64a" strokeWidth="1" />
            <path d="M75 1l5 5-5 5-5-5z" fill="#d4a64a" />
          </svg>
          <p className="lead">
            I build full-stack apps and machine learning systems, explore where AI meets everyday
            software, and find inspiration in books, poetry and good ideas.
          </p>
          <Link className="btn solid" to="/#works">Explore my work →</Link>
          <div className="foot lbl">Duke ’27 · Computer Science, AI/ML</div>
        </div>
        <div className="stack">
          <BookStack />
        </div>
      </div>
    </header>
  );
}
