import React from 'react';

export default function SkipLink({ href = '#main' }) {
  return (
    <a href={href} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 z-[10000] rounded bg-cyan-500/20 text-cyan-200 px-3 py-2">
      Skip to content
    </a>
  );
}
