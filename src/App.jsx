import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Skills from './sections/Skills.jsx';
import ProjectsGrid from './sections/ProjectsGrid.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import SkipLink from './components/SkipLink.jsx';

const ParticlesCanvas = React.lazy(() => import('./components/ParticlesCanvas.jsx'));

const ENABLE_PARTICLES = (import.meta.env.VITE_ENABLE_PARTICLES ?? 'true') !== 'false';

export default function App() {
  const [reduced, setReduced] = useState(false);
  const [enableParticles, setEnableParticles] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preferEnv = (import.meta.env.PREFER_REDUCED_MOTION ?? 'false') === 'true';
    const onChange = () => setReduced(mql.matches || preferEnv);
    onChange();
    mql.addEventListener?.('change', onChange);
    return () => mql.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const isSmall = window.matchMedia('(max-width: 768px)').matches;
    if (!isSmall && !reduced && ENABLE_PARTICLES) {
      // lazy enable after first paint
      const t = setTimeout(() => setEnableParticles(true), 400);
      return () => clearTimeout(t);
    }
  }, [reduced]);

  return (
    <div className="min-h-full text-slate-200 relative">
      <div className="noise-overlay" aria-hidden="true"></div>
      <SkipLink href="#main" />
      <Header />

      <main id="main" className="relative z-10">
        <Hero reducedMotion={reduced} />
        <Skills reducedMotion={reduced} />
        <ProjectsGrid reducedMotion={reduced} />
        <About reducedMotion={reduced} />
        <Contact reducedMotion={reduced} />
      </main>

      <Footer />

      <AnimatePresence>
        {enableParticles && (
          <Suspense fallback={null}>
            <ParticlesCanvas reducedMotion={reduced} />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}
