import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import Badge from './Badge.jsx';
import buildSrcSet from '../utils/buildSrcSet.js';

const MotionArticle = motion.article;

const ProjectCard = forwardRef(function ProjectCard({ project, onOpen }, ref) {
  const { title, cover, tags = [], summary } = project;

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen?.();
    }
  };

  return (
    <MotionArticle
      ref={ref}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="group relative rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 focus-within:bg-white/10"
      tabIndex={0}
      role="button"
      aria-label={`Open project ${title}`}
      onKeyDown={handleKey}
      onClick={() => onOpen?.()}
    >
      <div className="aspect-[16/9] overflow-hidden">
        <motion.img
          layoutId={`project-${project.id}`}
          loading="lazy"
          src={cover?.src || '/images/placeholder.webp'}
          width="640"
          height="360"
          alt={cover?.alt || `${title} cover`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          srcSet={buildSrcSet(cover?.src || '/images/placeholder.webp', [480, 640, 800, 1200])}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-heading font-semibold text-base text-white">{title}</h3>
          <div className="flex items-center gap-2">
            {tags.slice(0, 2).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </div>
        {summary && <p className="text-sm text-slate-400 line-clamp-2">{summary}</p>}
      </div>
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cyan-400/0 group-hover:ring-cyan-400/30 transition-shadow">
        <span className="absolute inset-0 shadow-neon opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true"></span>
      </div>
    </MotionArticle>
  );
});

export default ProjectCard;
