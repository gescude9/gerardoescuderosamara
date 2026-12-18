'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { hero } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { gsap, useInView, useReducedMotion, useWebGL } from '@/lib/motion';
import Portrait from '../Portrait';
import Reticle from '../Reticle';
import { scrollToId } from '../SmoothScroll';

const HeroField = dynamic(() => import('../three/HeroField'), { ssr: false });

export default function Hero() {
  const { tr } = useLang();
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const inView = useInView(root);
  const [ready, setReady] = useState(false);

  useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const el = root.current; if (!el) return;
    const ctx = gsap.context(() => {
      const d = reduced ? 0.01 : 1;
      const intro = gsap.timeline({ delay: 0.2 });
      intro.fromTo('[data-h=portrait]', { opacity: 0, scale: 1.06, filter: 'brightness(0)' }, { opacity: 1, scale: 1, filter: 'brightness(1)', duration: 2.6 * d, ease: 'power2.out' })
        .fromTo('[data-h=reticle]', { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 1.4 * d, ease: 'expo.out' }, reduced ? 0 : 1.0)
        .fromTo('[data-h=line] > span', { yPercent: 110 }, { yPercent: 0, duration: 1.4 * d, stagger: 0.12, ease: 'expo.out' }, reduced ? 0 : 0.7)
        .fromTo('[data-h=meta]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1 * d, stagger: 0.08, ease: 'power3.out' }, reduced ? 0 : 1.4)
        .fromTo('[data-h=hud] > *', { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.6 * d, stagger: 0.09, ease: 'power2.out' }, reduced ? 0 : 1.8);
      if (reduced) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.8, onUpdate: (s) => { progress.current = s.progress; } } });
      tl.to('[data-h=portrait]', { scale: 1.35, yPercent: 8, ease: 'none' }, 0)
        .to('[data-h=reticle]', { scale: 2.4, opacity: 0, ease: 'none' }, 0)
        .to('[data-depth="1"]', { xPercent: -18, yPercent: -40, scale: 1.25, opacity: 0, ease: 'none' }, 0)
        .to('[data-depth="2"]', { xPercent: 10, yPercent: -10, scale: 1.12, opacity: 0, ease: 'none' }, 0)
        .to('[data-depth="3"]', { xPercent: -6, yPercent: 30, scale: 1.05, opacity: 0, ease: 'none' }, 0)
        .to('[data-h=meta], [data-h=hud]', { opacity: 0, y: -30, ease: 'none' }, 0)
        .to('[data-h=veil]', { opacity: 0.85, duration: 0.3, ease: 'none' }, 0.7);
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="vision" ref={root} className="relative h-[230vh]" aria-label="Gerardo Escudero Samara">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[radial-gradient(ellipse_at_60%_45%,#2a0805_0%,#0b0302_45%,#050505_75%)]">
        <div className="absolute inset-0" aria-hidden>
          {webgl && ready && <HeroField progress={progress} active={inView && !reduced} />}
        </div>
        <div className="scanline" aria-hidden />

        {/* Portrait + reticle. The container keeps the photo's aspect (957x1600) so the reticle sits on the head. */}
        <div data-h="portrait" className="absolute bottom-0 left-1/2 aspect-[957/1600] h-[80svh] -translate-x-[40%] opacity-0 will-change-transform md:left-[60%] md:h-[94svh]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_40%,rgba(255,70,30,0.35),transparent_60%)] blur-2xl" aria-hidden />
          <Portrait className="relative" />
          <div data-h="reticle" className="pointer-events-none absolute left-[56%] top-[25%] w-[78%] -translate-x-1/2 -translate-y-1/2 opacity-0" aria-hidden>
            <Reticle className="h-full w-full" />
          </div>
          {/* sweep line */}
          {!reduced && <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden><div className="h-1/2 w-full bg-[linear-gradient(180deg,transparent,rgba(255,59,47,0.10)_85%,rgba(255,120,60,0.55)_100%)] animate-[sweep_5s_cubic-bezier(.6,0,.4,1)_infinite]" style={{ mixBlendMode: 'screen' }} /></div>}
        </div>

        <h1 className="pointer-events-none absolute inset-0 flex flex-col justify-center px-5 md:px-10" style={{ perspective: '1000px' }}>
          <span className="sr-only">Gerardo Escudero Samara</span>
          {hero.name.map((w, i) => (
            <span key={w} data-h="line" data-depth={i + 1} aria-hidden
              className={`display block overflow-hidden text-[clamp(56px,15.5vw,250px)] will-change-transform ${i === 1 ? 'self-end text-right' : ''} ${i === 2 ? 'metal' : 'text-white'}`}
              style={{ mixBlendMode: i === 1 ? 'difference' : 'normal' }}>
              <span className="block">{w}</span>
            </span>
          ))}
        </h1>

        {/* HUD readout */}
        <dl data-h="hud" className="absolute bottom-28 right-10 hidden gap-1.5 border-l border-[#ff3b2f]/60 bg-black/30 py-3 pl-4 pr-6 backdrop-blur-sm md:grid" aria-label="Profile">
          {hero.hud.map((h, i) => (
            <div key={i} className="hud-mono flex gap-3 text-white/70">
              <dt className="w-32 text-[#f5b941]/80">{tr(h.k)}</dt>
              <dd className="flex items-center gap-2">{i === 0 && <span className="blink inline-block h-1.5 w-1.5 rounded-full bg-[#ff3b2f]" />}{tr(h.v)}</dd>
            </div>
          ))}
        </dl>

        <div className="absolute inset-x-5 bottom-8 flex items-end justify-between gap-6 md:inset-x-10 md:bottom-10">
          <div className="max-w-[440px]">
            <p data-h="meta" className="kicker mb-3">{tr(hero.roles)}</p>
            <p data-h="meta" className="text-[15px] leading-relaxed text-white/70 md:text-[17px]">{tr(hero.statement)}</p>
          </div>
          <button data-h="meta" onClick={() => scrollToId('story')} className="hidden flex-col items-center gap-3 md:flex" aria-label={tr(hero.scroll)}>
            <span className="kicker [writing-mode:vertical-rl]">{tr(hero.scroll)}</span>
            <span className="scroll-line" />
          </button>
        </div>
        <div data-h="veil" className="pointer-events-none absolute inset-0 bg-[#050505] opacity-0" />
      </div>
    </section>
  );
}
