import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlintButton from '../components/GlintButton.jsx';

if (typeof window !== 'undefined' && gsap && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero({ reducedMotion = false }) {
  const sectionRef = useRef(null);
  const layerSlow = useRef(null);
  const layerFast = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.2 });

  const intensity = Number(import.meta.env.VITE_PARALLAX_INTENSITY || 0.6);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(layerSlow.current, {
        yPercent: -10 * intensity,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
      gsap.to(layerFast.current, {
        yPercent: -20 * intensity,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [intensity, reducedMotion]);

  const onPointerMove = (e) => {
    if (reducedMotion) return;
    const isSmall = window.matchMedia('(max-width: 768px)').matches;
    if (isSmall) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px * 20);
    y.set(py * 20);
  };

  return (
    <section ref={sectionRef} onPointerMove={onPointerMove} className="relative pt-28 sm:pt-32 pb-24 sm:pb-32 overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        {/* Decorative glass blobs */}
        <div ref={layerSlow} className="absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl bg-cyan-500/20" />
        <div ref={layerFast} className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl bg-pink-500/10" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="font-heading text-4xl sm:text-6xl font-bold text-white tracking-tight"
          style={{
            transform: 'translateZ(0)',
          }}
        >
          Building calm, futuristic web experiences
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.05 } }}
          className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300"
        >
          Senior frontend engineer + designer crafting performant interfaces with React, animations, and accessibility front-and-center.
        </motion.p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <GlintButton onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>View Projects</GlintButton>
          <a href="#contact" className="px-5 py-3 rounded-md border border-white/10 hover:bg-white/10">Contact me</a>
        </div>
      </div>

      {/* subtle rings that react to pointer */}
      <motion.svg
        width="320" height="320" viewBox="0 0 320 320"
        className="absolute left-[10%] top-[40%] opacity-60"
        style={{ x: springX, y: springY }}
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="120" fill="none" stroke="#00f5ff" strokeOpacity="0.35" strokeWidth="2" />
        <circle cx="160" cy="160" r="80" fill="none" stroke="#00f5ff" strokeOpacity="0.25" strokeWidth="2" />
      </motion.svg>
    </section>
  );
}
