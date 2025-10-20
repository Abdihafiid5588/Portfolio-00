import React, { useEffect, useState } from 'react';

export default function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = stored || (prefersDark ? 'dark' : 'dark');
    setTheme(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <button
      type="button"
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 transition ${className}`}
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="drop-shadow"><path fill="currentColor" d="M12 3a1 1 0 0 1 1 1v1.055a7 7 0 0 1 6.945 6.945H21a1 1 0 1 1 0 2h-1.055A7 7 0 0 1 13 20.945V22a1 1 0 1 1-2 0v-1.055A7 7 0 0 1 4.055 14H3a1 1 0 1 1 0-2h1.055A7 7 0 0 1 11 5.055V4a1 1 0 0 1 1-1Z"/></svg>
    </button>
  );
}
