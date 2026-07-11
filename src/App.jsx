import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Portfolio from './components/Portfolio';
import Divider from './components/Divider';
import About from './components/About';
import SelectedWorks from './components/SelectedWorks';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import IntroLoader from './components/IntroLoader';
import { LightboxProvider } from './context/LightboxContext';

function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduce');
    }
  }, []);

  return (
    <LightboxProvider>
      {!ready && <IntroLoader onDone={() => setReady(true)} />}
      <Nav />
      <Hero ready={ready} />
      <Marquee />
      <Portfolio />
      <Divider />
      <About />
      <SelectedWorks />
      <Services />
      <Contact />
      <Footer />
      <Lightbox />
      <ScrollProgress />
      <CustomCursor />
    </LightboxProvider>
  );
}

export default App;
