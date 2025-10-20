import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import ThemeToggle from './ThemeToggle.jsx';
import clsx from 'clsx';
import useRafThrottle from '../utils/useRafThrottle.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const { scrollY } = useScroll();

  const onScroll = useRafThrottle(() => {
    setScrolled(window.scrollY > 8);
  }, 16);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <motion.header
      ref={headerRef}
      className={clsx(
        'fixed top-0 inset-x-0 z-50 transition-all',
        scrolled ? 'backdrop-blur-md bg-white/6 border-b border-white/10' : 'bg-transparent'
      )}
      style={{ boxShadow: '0 1px 0 0 rgba(255,255,255,0.05)' }}
      aria-label="Primary"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={clsx('flex items-center justify-between py-4 transition-all', scrolled && 'py-2')}> 
          <a href="#" className="flex items-center gap-2 text-cyan-300">
            <span className="h-3 w-3 rounded-full bg-cyan-400 shadow-neon" aria-hidden="true"></span>
            <span className="font-heading font-semibold tracking-wide">Your Name</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#projects" className="hover:text-cyan-200">Projects</a>
            <a href="#skills" className="hover:text-cyan-200">Skills</a>
            <a href="#about" className="hover:text-cyan-200">About</a>
            <a href="#contact" className="hover:text-cyan-200">Contact</a>
            <ThemeToggle />
            <a href="/resume.pdf" className="ml-2 px-3 py-2 rounded glint-btn border border-white/10 bg-white/10 hover:bg-white/15 text-cyan-200" download>
              Resume
            </a>
          </nav>
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="inline-flex items-center justify-center h-10 w-10 rounded-md border border-white/10 bg-white/5 text-slate-200"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>
            </button>
          </div>
        </div>
      </div>

      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </motion.header>
  );
}

function MobileDrawer({ open, onClose }) {
  const panelRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector('a,button');
    first?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresenceWrapper open={open}>
      <div className="fixed inset-0 z-40 bg-black/60" onClick={onClose} aria-hidden="true"></div>
      <div ref={panelRef} className="fixed top-0 right-0 bottom-0 w-72 z-[41] glass p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="font-heading font-semibold">Menu</span>
          <button onClick={onClose} aria-label="Close menu" className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/10 bg-white/5">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.7 2.89 18.3 9.17 12 2.89 5.71 4.3 4.3l6.3 6.29L16.89 4.3z"/></svg>
          </button>
        </div>
        <nav className="flex flex-col gap-4 text-slate-200">
          <a href="#projects" onClick={onClose} className="hover:text-cyan-200">Projects</a>
          <a href="#skills" onClick={onClose} className="hover:text-cyan-200">Skills</a>
          <a href="#about" onClick={onClose} className="hover:text-cyan-200">About</a>
          <a href="#contact" onClick={onClose} className="hover:text-cyan-200">Contact</a>
          <a href="/resume.pdf" className="mt-2" onClick={onClose}>Download resume</a>
        </nav>
      </div>
    </AnimatePresenceWrapper>
  );
}

function AnimatePresenceWrapper({ open, children }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {children[0]}
          </motion.div>
          <motion.aside
            initial={{ x: 320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 320, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            {children[1]}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
