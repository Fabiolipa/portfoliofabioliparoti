import useScramble from '../hooks/useScramble';

export default function ScrambleLabel({ text, className = '' }) {
  const [ref, display] = useScramble(text);
  return (
    <div ref={ref} className={`eyebrow ${className}`.trim()}>
      {display}
    </div>
  );
}
