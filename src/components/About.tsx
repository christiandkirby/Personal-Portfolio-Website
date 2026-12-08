const spines = ["#7b2a24", "#1d2f55", "#3d5a3a", "#8a6a2e", "#5a2f4a", "#2f5287", "#a8563a", "#2b2b2b"];

function Bookshelf() {
  const shelves = Array.from({ length: 5 }, (_, r) => {
    const by = 20 + r * 100;
    const books: JSX.Element[] = [];
    let x = 8;
    let k = r * 3;
    while (true) {
      const w = 12 + ((k * 7) % 14);
      const h = 62 + ((k * 13) % 22);
      if (x + w > 392) break;
      books.push(
        <g key={k}>
          <rect x={x} y={by + 84 - h} width={w} height={h} fill={spines[k % spines.length]} />
          <rect x={x + 2} y={by + 90 - h} width={w - 4} height="2" fill="#d4a64a" opacity=".7" />
        </g>
      );
      x += w + 1;
      k++;
    }
    return (
      <g key={r}>
        {books}
        <rect x="0" y={by + 84} width="400" height="12" fill="#4a2f1b" />
        <rect x="0" y={by + 84} width="400" height="3" fill="#6b4528" />
      </g>
    );
  });

  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="lamp" cx=".7" cy=".1" r=".9">
          <stop offset="0" stopColor="#ffd58a" stopOpacity=".22" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </radialGradient>
      </defs>
      <rect width="400" height="520" fill="#21140c" />
      {shelves}
      <rect width="400" height="520" fill="url(#lamp)" />
    </svg>
  );
}

const interests = [
  { name: "Reading", path: "M18 9c-4-3-9-3-14-2v20c5-1 10-1 14 2 4-3 9-3 14-2V7c-5-1-10-1-14 2zM18 9v20" },
  { name: "Poetry", path: "M30 4C18 6 10 16 8 30M30 4c-2 10-8 17-18 20M14 22l6-2" },
  { name: "Technology", path: "M8 8h20a2 2 0 012 2v12a2 2 0 01-2 2H8a2 2 0 01-2-2V10a2 2 0 012-2zM2 28h32" },
];

export default function About() {
  return (
    <section className="band about" id="about">
      <span className="corner" />
      <div className="wrap">
        <div>
          <div className="ch">Chapter III</div>
          <h2>About the Author.</h2>
          <p>
            I’m Christian, a Computer Science student at Duke concentrating in AI and machine learning,
            graduating in May 2027. I like building useful tools end to end: the interface, the API, the
            database and the model behind it.
          </p>
          <p>
            I’m a teaching assistant for CS 370 (Introduction to Artificial Intelligence), a Gates Scholar,
            and part of NSBE and Duke Applied Machine Learning.
          </p>
          <div className="phil">
            <b>My philosophy:</b>
            <q>Build thoughtfully. Learn continuously.</q>
          </div>
          <div className="ints">
            {interests.map((i) => (
              <div key={i.name}>
                <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={i.path} />
                </svg>
                {i.name}
              </div>
            ))}
          </div>
        </div>
        <div className="shelf" aria-hidden="true">
          <Bookshelf />
        </div>
      </div>
    </section>
  );
}
