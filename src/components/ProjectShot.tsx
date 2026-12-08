import type { ShotKind } from "../data/projects";

// Drawn stand-ins for project screenshots. Swap any of these for a real <img> when you have one.

function AppShot() {
  const bars = [40, 60, 35, 70, 52, 64];
  const accents = ["#b3343a", "#2f5287", "#d4a64a"];
  return (
    <svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#f6f2ea" />
      <rect width="70" height="200" fill="#14213d" />
      <circle cx="16" cy="16" r="5" fill="#b3343a" />
      <rect x="26" y="12" width="34" height="7" rx="2" fill="#f3e9d6" />
      {[40, 56, 72, 88, 104].map((y, i) => (
        <rect key={y} x="12" y={y} width={i ? 40 : 48} height="7" rx="2" fill={i ? "#4a5a82" : "#2f5287"} />
      ))}
      <rect x="84" y="14" width="90" height="10" rx="2" fill="#1d2f55" />
      {accents.map((c, i) => (
        <g key={c}>
          <rect x={84 + i * 76} y="34" width="68" height="40" rx="4" fill="#fff" stroke="#e2d9c6" />
          <rect x={92 + i * 76} y="44" width="30" height="5" rx="2" fill="#bbb" />
          <rect x={92 + i * 76} y="55" width="44" height="10" rx="2" fill={c} />
        </g>
      ))}
      <rect x="84" y="84" width="144" height="104" rx="4" fill="#fff" stroke="#e2d9c6" />
      {bars.map((h, i) => (
        <rect key={i} x={98 + i * 21} y={170 - h} width="12" height={h} fill="#2f5287" />
      ))}
      <rect x="236" y="84" width="68" height="104" rx="4" fill="#fff" stroke="#e2d9c6" />
      {[96, 114, 132, 150, 168].map((y) => (
        <rect key={y} x="244" y={y} width="50" height="8" rx="2" fill="#e8e0cf" />
      ))}
    </svg>
  );
}

function NetShot() {
  const n: [number, number][] = [[60, 60], [60, 140], [130, 40], [130, 100], [130, 160], [200, 70], [200, 130], [260, 100]];
  const edges = n.flatMap((a, i) =>
    n.slice(i + 1).filter((b) => b[0] - a[0] === 70 || b[0] - a[0] === 60).map((b) => [a, b] as const)
  );
  return (
    <svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#0e1c3a" />
      <g stroke="#4fa3ff" strokeOpacity=".45">
        {edges.map(([a, b], i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
        ))}
      </g>
      {n.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="13" fill="#7cc4ff" opacity=".18" />
          <circle cx={x} cy={y} r="7" fill="#7cc4ff" />
        </g>
      ))}
      <text x="282" y="104" fill="#f3e9d6" fontFamily="Inter" fontSize="11">101</text>
    </svg>
  );
}

function WaveShot() {
  return (
    <svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#111a2e" />
      {Array.from({ length: 44 }, (_, i) => {
        const h = 18 + Math.abs(Math.sin(i * 0.55) * 60 + Math.sin(i * 1.7) * 18);
        return <rect key={i} x={14 + i * 6.6} y={100 - h / 2} width="4" height={h} rx="2" fill={i % 9 === 0 ? "#d4a64a" : "#5f8fd6"} />;
      })}
      <rect x="14" y="170" width="120" height="8" rx="2" fill="#2a3a5e" />
      <rect x="14" y="170" width="79" height="8" rx="2" fill="#b3343a" />
      <text x="142" y="178" fill="#f3e9d6" fontFamily="Inter" fontSize="10">65.9%</text>
    </svg>
  );
}

function CardsShot() {
  const cards: [string, string][] = [["#d93a3a", "7"], ["#2f7de1", "2"], ["#e8b931", "9"], ["#2fa66a", "4"], ["#d93a3a", "+2"]];
  return (
    <svg viewBox="0 0 320 200">
      <defs>
        <linearGradient id="sw" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a1050" />
          <stop offset="1" stopColor="#0b1a3a" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#sw)" />
      {cards.map(([c, v], i) => (
        <g key={i} transform={`translate(${92 + i * 28} ${118 - Math.abs(i - 2) * 6}) rotate(${(i - 2) * 9})`}>
          <rect x="-20" y="-32" width="40" height="64" rx="6" fill="#fff" />
          <rect x="-16" y="-28" width="32" height="56" rx="4" fill={c} />
          <ellipse rx="12" ry="18" fill="#fff" transform="rotate(30)" />
          <text y="5" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="14" fill={c}>{v}</text>
        </g>
      ))}
      <rect x="120" y="18" width="80" height="24" rx="12" fill="#fff" fillOpacity=".14" stroke="#fff" strokeOpacity=".3" />
      <text x="160" y="34" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="11" fill="#fff">UNO!</text>
    </svg>
  );
}

const shots: Record<ShotKind, () => JSX.Element> = {
  app: AppShot,
  net: NetShot,
  wave: WaveShot,
  cards: CardsShot,
};

export default function ProjectShot({ kind }: { kind: ShotKind }) {
  const Shot = shots[kind];
  return (
    <div className="shot" aria-hidden="true">
      <Shot />
    </div>
  );
}
