import React from 'react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-white/5 mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} Your Name. Built with React, Tailwind, Framer Motion, and GSAP.
        </p>
        <ul className="flex items-center gap-4">
          <li><a className="hover:text-cyan-200" href="https://github.com" target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a className="hover:text-cyan-200" href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a className="hover:text-cyan-200" href="mailto:hello@example.com">Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
