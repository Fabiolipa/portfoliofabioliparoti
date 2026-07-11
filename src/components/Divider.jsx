import ImageSlot from './ImageSlot';
import FadeUp from './FadeUp';
import useParallax from '../hooks/useParallax';

export default function Divider() {
  const parallaxRef = useParallax(0.3, ' scale(1.18)');

  return (
    <FadeUp className="ih divider">
      <div className="ih-in divider-media" ref={parallaxRef}>
        <ImageSlot id="divider-1" alt="foto concerto a tutta larghezza" className="divider-img" />
      </div>
      <div className="divider-line" />
    </FadeUp>
  );
}
