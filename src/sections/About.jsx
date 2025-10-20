import React from 'react';

const TIMELINE = [
  { year: '2025', text: 'Senior Frontend Engineer at HyperWeb — leading design systems and motion.' },
  { year: '2023', text: 'Frontend Engineer at CloudScale — shipped analytics platform.' },
  { year: '2021', text: 'Graduated with BSc. in Computer Science.' },
];

export default function About() {
  return (
    <section id="about" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white">About</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-slate-300">I design and build interfaces that feel calm yet alive — balancing accessibility, performance, and motion design. I love systems, tokens, and tiny details that add up to big quality.</p>
            <p className="text-slate-300">Outside work, I explore generative art, music, and cycling. I care about mentoring and clear documentation.</p>
          </div>
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 to-transparent" aria-hidden="true"></div>
            <ol className="space-y-6">
              {TIMELINE.map((item) => (
                <li key={item.year} className="relative">
                  <div className="absolute -left-[9px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-neon" aria-hidden="true"></div>
                  <div className="rounded-lg glass p-4">
                    <div className="text-sm text-cyan-200 font-medium">{item.year}</div>
                    <p className="text-slate-300">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
