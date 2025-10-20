import React, { Suspense, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard.jsx';

const LazyProjectModal = React.lazy(() => import('../components/ProjectModal.jsx'));

const PROJECTS = [
  {
    id: 'p1',
    title: 'Neon Commerce',
    tags: ['Frontend', 'Design'],
    cover: { src: '/images/projects/neon-commerce.webp', alt: 'Neon commerce storefront' },
    summary: 'Headless commerce storefront with smooth micro-interactions and A11Y.'
  },
  {
    id: 'p2',
    title: 'Analytics Pulse',
    tags: ['Fullstack'],
    cover: { src: '/images/projects/analytics-pulse.webp', alt: 'Realtime analytics dashboard' },
    summary: 'Realtime dashboard with WebSockets, GPU charts, and offline fallbacks.'
  },
  {
    id: 'p3',
    title: 'Design System Prism',
    tags: ['Design', 'Frontend'],
    cover: { src: '/images/projects/prism-ds.webp', alt: 'Design system components' },
    summary: 'Token-driven design system with dark mode and motion guidelines.'
  },
  {
    id: 'p4',
    title: 'AI Notes',
    tags: ['Fullstack', 'Frontend'],
    cover: { src: '/images/projects/ai-notes.webp', alt: 'AI note taking app' },
    summary: 'RAG-powered notes app with semantic search and delightful UX.'
  },
];

const TAGS = ['All', 'Frontend', 'Fullstack', 'Design'];

export default function ProjectsGrid({ reducedMotion = false }) {
  const [active, setActive] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const filtered = useMemo(() => {
    if (active === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.tags.includes(active));
  }, [active]);

  const openModal = (id) => {
    const idx = filtered.findIndex(p => p.id === id);
    setIndex(idx >= 0 ? idx : 0);
    setModalOpen(true);
    document.querySelector('main')?.setAttribute('aria-hidden', 'true');
  };
  const closeModal = () => {
    setModalOpen(false);
    document.querySelector('main')?.removeAttribute('aria-hidden');
  };

  return (
    <section id="projects" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white">Projects</h2>
          <div className="flex items-center gap-2">
            {TAGS.map(tag => (
              <button
                key={tag}
                role="tab"
                aria-pressed={active === tag}
                onClick={() => setActive(tag)}
                className={`px-3 py-1.5 rounded-full text-sm border ${active === tag ? 'border-cyan-400 text-cyan-200 bg-white/10' : 'border-white/10 text-slate-300 bg-white/5 hover:bg-white/10'}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <LayoutGroup>
          <motion.div layout className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={() => openModal(p.id)} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <Suspense fallback={null}>
            <LazyProjectModal
              isOpen={modalOpen}
              onClose={closeModal}
              projects={filtered}
              index={index}
              setIndex={setIndex}
              sharedId="project"
            />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  );
}
