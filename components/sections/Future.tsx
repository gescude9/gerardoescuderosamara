'use client';
import { useEffect, useRef } from 'react';
import { future } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { gsap, useReducedMotion } from '@/lib/motion';

export default function Future() {
  const { tr, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const speed = useRef(0.2);
  const reduced = useReducedMotion();

  // Lightweight 2D warp starfield.
  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const g = c.getContext('2d')!; let raf = 0, w = 0, h = 0, running = false;
    const N = 520; const stars = Array.from({ length: N }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
    const size = () => { const d = Math.min(2, devicePixelRatio); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    const draw = () => {
      g.fillStyle = 'rgba(5,6,11,0.35)'; g.fillRect(0, 0, w, h);
      for (const s of stars) {
        const pz = s.z; s.z -= 0.0025 * (1 + speed.current * 8);
        if (s.z <= 0.01) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
        const k = 0.5 / s.z, pk = 0.5 / pz;
        const x = w / 2 + s.x * k * w * 0.5, y = h / 2 + s.y * k * h * 0.5;
        const px = w / 2 + s.x * pk * w * 0.5, py = h / 2 + s.y * pk * h * 0.5;
        g.strokeStyle = `rgba(${s.z < 0.2 ? '54,231,255' : '230,235,245'},${Math.min(1, (1 - s.z) * 1.2)})`;
        g.lineWidth = (1 - s.z) * 2; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
      }
      if (running) raf = requestAnimationFrame(draw);
    };
    if (reduced) { draw(); return () => removeEventListener('resize', size); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !running) { running = true; draw(); } else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); } });
    io.observe(c);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, [reduced]);

  useEffect(() => {
    const el = root.current; if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-f=w]', { opacity: 0, y: 40, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.12, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 65%' } });
    }, el);
    return () => ctx.revert();
  }, [reduced, lang]);

  const words = tr(future.statement).split(' ');
  return (
    <section id="future" ref={root} className="relative">
      <div className="relative flex min-h-[80svh] items-center justify-center overflow-hidden">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#05060b_85%)]" aria-hidden />
        <div className="relative z-10 px-5 text-center">
          <p className="mb-8"><span className="pill">{tr(future.kicker)}</span></p>
          <h2 className="display mx-auto max-w-[1200px] text-[clamp(36px,6.4vw,104px)] text-white glow-text" aria-label={tr(future.statement)}>
            {words.map((w, i) => (
              <span key={i + w} data-f="w" aria-hidden className={`inline-block ${i >= words.length - 3 ? 'grad-text' : ''}`}>{w}&nbsp;</span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
