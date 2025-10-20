import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useLockBodyScroll from '../utils/useLockBodyScroll.js';

export default function ProjectModal({ isOpen, onClose, projects, index = 0, setIndex, sharedId }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeBtnRef.current?.focus(), 0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex?.((i) => Math.min(projects.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setIndex?.((i) => Math.max(0, i - 1));
      if (e.key === 'Tab') {
        // trap focus within modal
        const focusables = dialogRef.current?.querySelectorAll('a, button, textarea, input, select, [tabindex]:not([tabindex="-1"])');
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, projects?.length, setIndex]);

  const project = projects?.[index];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center p-4" aria-labelledby="project-title" aria-modal="true" role="dialog" ref={dialogRef}>
          <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            className="relative z-[81] max-w-4xl w-full glass rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          >
            <div className="relative">
              <motion.picture layoutId={sharedId ? `${sharedId}-${project?.id}` : undefined}>
                <source type="image/avif" srcSet={(project?.cover?.src || '').replace(/\.[^\.]+$/, '.avif')} />
                <source type="image/webp" srcSet={(project?.cover?.src || '').replace(/\.[^\.]+$/, '.webp')} />
                <img src={project?.cover?.src} alt={project?.cover?.alt || `${project?.title} cover`} className="w-full h-auto object-cover" />
              </motion.picture>
              <button ref={closeBtnRef} onClick={onClose} className="absolute top-3 right-3 h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/10 bg-white/10 text-white" aria-label="Close modal">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.7 2.89 18.3 9.17 12 2.89 5.71 4.3 4.3l6.3 6.29L16.89 4.3z"/></svg>
              </button>
              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2">
                <button onClick={() => setIndex?.((i) => Math.max(0, i - 1))} className="h-10 w-10 rounded-full bg-white/10 border border-white/10 text-white" aria-label="Previous project">◀</button>
                <button onClick={() => setIndex?.((i) => Math.min(projects.length - 1, i + 1))} className="h-10 w-10 rounded-full bg-white/10 border border-white/10 text-white" aria-label="Next project">▶</button>
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h3 id="project-title" className="font-heading text-xl font-semibold text-white">{project?.title}</h3>
              {project?.summary && <p className="text-slate-300">{project.summary}</p>}
              {project?.content && <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: project.content }} />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
