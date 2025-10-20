import React, { useEffect, useRef } from 'react';
import useRafThrottle from '../utils/useRafThrottle.js';

const rand = (min, max) => Math.random() * (max - min) + min;

export default function ParticlesCanvas({ reducedMotion = false }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth * dpr);
    let height = (canvas.height = window.innerHeight * dpr);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    ctx.scale(dpr, dpr);

    // init particles
    const count = reducedMotion ? 30 : 60;
    particlesRef.current = new Array(count).fill(0).map(() => ({
      x: rand(0, width / dpr),
      y: rand(0, height / dpr),
      r: rand(1.2, 2.6),
      vx: rand(-0.2, 0.2),
      vy: rand(-0.2, 0.2),
      hue: 180 + rand(-10, 10),
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth * dpr;
      height = canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.style.width = '100%';
      canvas.style.height = '100%';
    };
    window.addEventListener('resize', onResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      particlesRef.current.forEach(p => {
        // pointer repulse
        const pr = 80;
        if (pointerRef.current.active) {
          const dx = p.x - pointerRef.current.x;
          const dy = p.y - pointerRef.current.y;
          const dist = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, pr - dist) / pr;
          p.vx += (dx / dist) * force * 0.4;
          p.vy += (dy / dist) * force * 0.4;
        }

        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.98; p.vy *= 0.98;
        if (p.x < -10) p.x = width / dpr + 10;
        if (p.y < -10) p.y = height / dpr + 10;
        if (p.x > width / dpr + 10) p.x = -10;
        if (p.y > height / dpr + 10) p.y = -10;

        // draw glow orb
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 12);
        grd.addColorStop(0, `rgba(0,245,255,0.85)`);
        grd.addColorStop(1, 'rgba(0,245,255,0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 10, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
      rafRef.current = requestAnimationFrame(draw);
    };
    if (!reducedMotion) rafRef.current = requestAnimationFrame(draw);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = (e.clientX - rect.left);
      pointerRef.current.y = (e.clientY - rect.top);
      pointerRef.current.active = true;
    };
    const onPointerLeave = () => { pointerRef.current.active = false; };
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
