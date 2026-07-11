const WORDS = ['EVENTS', 'CONCERTS', 'STREET PHOTOGRAPHY', 'RITRATTI', 'FESTIVALS'];

export default function Marquee() {
  const sequence = [...WORDS, ...WORDS];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {sequence.map((word, i) => (
          <span className="marquee-item" key={`${word}-${i}`}>
            <span className="marquee-word">{word}</span>
            <span className="marquee-star">★</span>
          </span>
        ))}
      </div>
    </div>
  );
}
