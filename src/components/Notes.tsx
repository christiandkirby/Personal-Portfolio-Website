const notes = [
  {
    title: "Production ML Engineering",
    text: "Building beyond notebooks and understanding production pipelines.",
    color: "#2f5287",
    icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  },
  {
    title: "Backend Engineering",
    text: "Deepening knowledge of Java, Spring, databases, and system design.",
    color: "#b3343a",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v14c0 1.7 3 3 7 3s7-1.3 7-3V5M5 12c0 1.7 3 3 7 3s7-1.3 7-3" />
      </>
    ),
  },
];

export default function Notes() {
  return (
    <section className="band notes" id="notes">
      <div className="wrap">
        <div className="card2">
          <div className="top lbl">
            <span>THE AUTHOR’S NOTES</span>
            <span>P. 027</span>
          </div>
          <h2>Currently exploring.</h2>
          {notes.map((n) => (
            <div className="row" key={n.title}>
              <div className="ico" style={{ background: n.color }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  {n.icon}
                </svg>
              </div>
              <div>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </div>
            </div>
          ))}
          <div className="bot lbl">
            <span>ALWAYS A WORK IN PROGRESS</span>
            <a href="#contact">NEXT CHAPTER →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
