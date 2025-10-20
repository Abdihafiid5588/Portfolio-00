import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined' && gsap && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

const SKILLS = {
  Frontend: [
    { label: 'React', value: 90 },
    { label: 'TypeScript', value: 85 },
    { label: 'TailwindCSS', value: 90 },
    { label: 'Framer Motion', value: 80 },
  ],
  Backend: [
    { label: 'Node.js', value: 75 },
    { label: 'Express', value: 70 },
    { label: 'GraphQL', value: 65 },
  ],
  Tools: [
    { label: 'Vite', value: 90 },
    { label: 'Jest', value: 70 },
    { label: 'Cypress', value: 65 },
  ],
};

export default function Skills({ reducedMotion = false }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      ref.current.querySelectorAll('[data-progress]')?.forEach((el) => {
        const value = Number(el.getAttribute('data-progress'));
        gsap.fromTo(el, { width: '0%' }, {
          width: `${value}%`,
          ease: 'power2.out',
          duration: 1.2,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="skills" ref={ref} className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white">Skills</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(SKILLS).map(([group, skills]) => (
            <div key={group} className="space-y-5 p-5 rounded-xl glass">
              <h3 className="font-heading text-lg text-slate-200">{group}</h3>
              <ul className="space-y-4">
                {skills.map((s) => (
                  <li key={s.label} className="">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-slate-300">{s.label}</span>
                      <span className="text-slate-400">{s.value}%</span>
                    </div>
                    <div className="h-2 rounded bg-white/5 border border-white/10 overflow-hidden">
                      <div
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={s.value}
                        aria-label={`${s.label} skill ${s.value}%`}
                        className="h-full bg-[var(--neon-primary)] shadow-neon relative"
                        style={{ width: reducedMotion ? `${s.value}%` : '0%' }}
                        data-progress={s.value}
                      >
                        <span className="absolute -top-2 right-0 w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true"></span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
