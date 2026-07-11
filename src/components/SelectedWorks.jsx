import ImageSlot from './ImageSlot';
import Reveal from './Reveal';
import FadeUp from './FadeUp';
import ScrambleLabel from './ScrambleLabel';

export default function SelectedWorks() {
  return (
    <section id="works" className="works">
      <Reveal className="px section-head">
        <ScrambleLabel text="// I miei preferiti" />
        <h2 className="section-title">SELECTED SHOTS.</h2>
        <p className="section-lead">
          Qualche scatto a cui sono affezionato, senza una categoria precisa.
        </p>
      </Reveal>

      <FadeUp className="ih work-solo">
        <div className="ih-in">
          <ImageSlot id="sw-1" alt="foto migliore 01" className="tile-img" />
        </div>
        <div className="ih-ov" />
      </FadeUp>

      <Reveal className="work-two">
        <div className="ih work-two-item">
          <div className="ih-in">
            <ImageSlot id="sw-2" alt="foto 02" className="tile-img" variant="thumb" />
          </div>
          <div className="ih-ov" />
        </div>
        <div className="ih work-two-item">
          <div className="ih-in">
            <ImageSlot id="sw-3" alt="foto 03" className="tile-img" variant="thumb" />
          </div>
          <div className="ih-ov" />
        </div>
      </Reveal>

      <FadeUp className="ih work-solo">
        <div className="ih-in">
          <ImageSlot id="sw-4" alt="foto 04" className="tile-img" />
        </div>
        <div className="ih-ov" />
      </FadeUp>

      <Reveal className="work-three">
        <div className="ih">
          <div className="ih-in">
            <ImageSlot id="sw-5" alt="foto 05" className="tile-img" variant="thumb" />
          </div>
          <div className="ih-ov" />
        </div>
        <div className="ih">
          <div className="ih-in">
            <ImageSlot id="sw-6" alt="foto 06" className="tile-img" variant="thumb" />
          </div>
          <div className="ih-ov" />
        </div>
      </Reveal>
    </section>
  );
}
