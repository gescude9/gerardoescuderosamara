'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { hero, media, story } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { useInView, useReducedMotion, useWebGL } from '@/lib/motion';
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
  const [on, setOn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t); }, []);
  const show = (d: number, base = '') => ({ className: `${base} transition-all duration-1000 ease-out ${on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`, style: { transitionDelay: `${d}ms` } });

  return (
    <section id="vision" ref={root} className="relative min-h-[100svh] overflow-hidden" aria-label="Gerardo Escudero Samara">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_20%,transparent_70%)]" aria-hidden />
      <div className="absolute inset-0" aria-hidden>{webgl && on && <HeroField progress={progress} active={inView && !reduced} />}</div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1320px] items-center gap-6 px-5 pb-16 pt-20 md:pt-24 md:grid-cols-[1.1fr_0.9fr] md:px-10">
        {/* Copy */}
        <div className="relative z-10 order-2 md:order-1">
          <p {...show(100)}><span className="pill">{tr(hero.pill)}</span></p>
          <h1 {...show(250, 'display mt-6 text-[clamp(44px,7.4vw,112px)]')}>
            <span className="block text-white glow-text">Gerardo</span>
            <span className="block text-white glow-text">Escudero</span>
            <span className="block grad-text">Samara</span>
          </h1>
          <p {...show(400, 'mt-6 text-[13px] font-bold uppercase tracking-[0.22em] text-[#ffc23d]')}>{tr(hero.roles)}</p>
          <p {...show(500, 'mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[#c3cad8] md:text-[19px]')}>{tr(hero.statement)}</p>
          <ul {...show(620, 'mt-7 flex flex-wrap gap-2')}>
            {story.stats.map((s) => <li key={s.n} className="chip"><b>{s.n}</b> {tr(s.l)}</li>)}
          </ul>
          <div {...show(760, 'mt-9 flex flex-wrap gap-3')}>
            <button className="btn btn-neon" onClick={() => scrollToId('contact')}>{tr(hero.cta1)}</button>
            <button className="btn btn-ghost" onClick={() => scrollToId('ventures')}>{tr(hero.cta2)} →</button>
          </div>
        </div>

        {/* Portrait + HUD */}
        <div {...show(0, 'relative order-1 mx-auto w-full max-w-[250px] sm:max-w-[320px] md:order-2 md:max-w-[520px]')}>
          <div className="relative aspect-[957/1600] max-h-[78svh] w-full md:max-h-[86svh]">
            <div className="absolute left-1/2 top-[30%] aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,49,49,.45)_0%,rgba(255,122,26,.18)_35%,transparent_65%)] blur-xl" aria-hidden />
            <div className="absolute left-1/2 top-[30%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#36e7ff]/40 shadow-[0_0_40px_rgba(54,231,255,.25),inset_0_0_40px_rgba(54,231,255,.15)]" aria-hidden />
            <Portrait className="relative" />
            <div className="pointer-events-none absolute left-[56%] top-[25%] w-[78%] -translate-x-1/2 -translate-y-1/2" aria-hidden><Reticle className="h-full w-full" /></div>
            {!reduced && media.portrait && <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ WebkitMaskImage: `url(${media.portrait})`, maskImage: `url(${media.portrait})`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'bottom', maskPosition: 'bottom' }} aria-hidden><div className="h-1/3 w-full animate-[sweep_4.5s_cubic-bezier(.6,0,.4,1)_infinite] bg-[linear-gradient(180deg,transparent,rgba(54,231,255,.08)_80%,rgba(54,231,255,.5)_100%)] mix-blend-screen" /></div>}
            {/* floating HUD cards */}
            <dl className="absolute -left-2 top-[46%] hidden gap-1 rounded-2xl border border-[#36e7ff]/50 bg-[#05060b]/70 px-4 py-3 shadow-[0_0_24px_rgba(54,231,255,.3)] backdrop-blur-md md:grid" aria-label="Profile">
              {hero.hud.map((h, i) => (
                <div key={i} className="hud-mono flex gap-3 !text-[10px]">
                  <dt className="w-28 text-[#36e7ff]">{tr(h.k)}</dt>
                  <dd className="flex items-center gap-2 text-white/85">{i === 0 && <span className="blink inline-block h-1.5 w-1.5 rounded-full bg-[#ff3131] shadow-[0_0_8px_#ff3131]" />}{tr(h.v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <button onClick={() => scrollToId('story')} className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex" aria-label={tr(hero.scroll)}>
        <span className="hud-mono">{tr(hero.scroll)}</span>
        <span className="h-9 w-5 rounded-full border-2 border-white/40 p-1"><span className="block h-2 w-1 animate-bounce rounded-full bg-[#ff3131] mx-auto" /></span>
      </button>
    </section>
  );
}
