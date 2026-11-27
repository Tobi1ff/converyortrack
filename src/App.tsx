import './App.css';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Products } from './sections/Products';
import { MineShield } from './sections/MineShield';
import { Gallery } from './sections/Gallery';
import { Goals } from './sections/Goals';
import { Contact } from './sections/Contact';
import { LogoBanner } from './sections/LogoBanner';
import { Footer } from './sections/Footer';
import { Jobs } from './sections/Jobs';
import { useEffect } from 'react';

function App() {
  const isJobsPage = window.location.pathname.replace(/\/+$/, '') === '/jobs';

  useEffect(() => {
    if (isJobsPage || !window.location.hash) return;
    const targetId = window.location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isJobsPage]);

  if (isJobsPage) {
    return (
      <div className="min-h-screen bg-brand-concrete">
        <Navigation />
        <Jobs />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-concrete">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <MineShield />
        <Gallery />
        <Goals />
        <Contact />
        <LogoBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
