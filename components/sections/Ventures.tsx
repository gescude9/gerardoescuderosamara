'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { media, ventures } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { gsap, useInView, useReducedMotion, useWebGL } from '@/lib/motion';
import { WorldScene } from '../Worlds';

const Headset = dynamic(() => import('../three/Headset'), { ssr: false });

export default function Ventures() {
  const { tr } = useLang();
  const root = useRef<HTMLElement>(null);
  const hp = useRef(0);
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const inView = useInView(root);
  const v = ventures.list[0];
  const others = ventures.list.slice(1);

  useEffect(() => {
    const el = root.current; if (!el || reduced) return;
    const ctx = gsap.context(() => {
      const proxy = { p: 0 };
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el.querySelector('[data-v=pin]'), start: 'top top', end: 'bottom bottom', scrub: 0.7 } });
      tl.to(proxy, { p: 1, duration: 3, onUpdate: () => { hp.current = proxy.p; } }, 0)
        .to('[data-v=intro]', { opacity: 0, y: -60, duration: 0.8 }, 1.1)
        .fromTo('[data-v=enter]', { opacity: 0, letterSpacing: '0.6em' }, { opacity: 1, letterSpacing: '0.32em', duration: 0.5 }, 2.1)
        .to('[data-v=enter]', { opacity: 0, duration: 0.3 }, 2.8)
        .fromTo('[data-v=worlds]', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.7, ease: 'power2.in' }, 2.75)
        .to('[data-v=headset]', { opacity: 0, duration: 0.3 }, 3.2);

      const scenes = gsap.utils.toArray<HTMLElement>('[data-v=scene]');
      const per = 0.95; const t0 = 3.0;
      scenes.forEach((s, i) => {
        const at = t0 + i * per;
        if (i > 0) tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.35 }, at - 0.2);
        tl.fromTo(s.querySelectorAll('[data-l=far]'), { scale: 1.05 }, { scale: 1.12, duration: per + 0.4 }, at - 0.2)
          .fromTo(s.querySelectorAll('[data-l=mid]'), { scale: 1.02, yPercent: 2 }, { scale: 1.16, yPercent: 0, duration: per + 0.4 }, at - 0.2)
          .fromTo(s.querySelectorAll('[data-l=near]'), { scale: 1.0 }, { scale: 1.3, duration: per + 0.4 }, at - 0.2)
          .fromTo(s.querySelector('[data-v=label]'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, at)
          .to(s.querySelector('[data-v=label]'), { opacity: 0, y: -40, duration: 0.25 }, at + per - 0.25);
      });
      const tEnd = t0 + scenes.length * per;
      tl.to('[data-v=worlds]', { opacity: 0.22, filter: 'blur(6px)', duration: 0.5 }, tEnd - 0.2)
        .fromTo('[data-v=quote] [data-q]', { opacity: 0, yPercent: 60 }, { opacity: 1, yPercent: 0, stagger: 0.06, duration: 0.5 }, tEnd)
        .fromTo('[data-v=cta]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, tEnd + 0.4)
        .to({}, { duration: 0.6 });
      gsap.set('[data-v=quote]', { autoAlpha: 1 });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  const quoteWords = tr(v.statement!).split(' ');

  if (reduced) {
    return (
      <section id="ventures" ref={root} className="relative px-5 py-32 md:px-10">
        <p className="kicker mb-8">{tr(ventures.kicker)}</p>
        <h2 className="display text-[clamp(56px,10vw,160px)]">{v.name}</h2>
        <p className="mt-4 kicker !text-white/80">Gerardo Escudero Samara — {tr(v.role)}</p>
        <p className="mt-8 max-w-[640px] text-lg text-white/70">{tr(v.description!)}</p>
        <div className="mt-16 grid grid-cols-2 gap-2 md:grid-cols-3">
          {ventures.worlds.map((w) => (
            <div key={w.id} className="relative aspect-video overflow-hidden"><WorldScene id={w.id} /><p className="absolute bottom-3 left-3 kicker !text-white">{tr(w.title)}</p></div>
          ))}
        </div>
        <blockquote className="display mt-20 max-w-[1100px] text-[clamp(36px,5vw,80px)]">“{tr(v.statement!)}”</blockquote>
        <a href={v.url} target="_blank" rel="noopener noreferrer" className="btn-premium mt-12">{tr(v.cta!)} <span className="arrow">→</span></a>
      </section>
    );
  }

  return (
    <section id="ventures" ref={root} className="relative">
      <div data-v="pin" className="relative h-[820vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* 3D headset */}
          <div data-v="headset" className="absolute inset-0" aria-hidden>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(255,59,47,0.22),transparent_60%)]" />
            {webgl && <Headset progress={hp} active={inView} />}
          </div>

          {/* Intro copy */}
          <div data-v="intro" className="pointer-events-none absolute inset-0 flex flex-col justify-between px-5 pb-10 pt-28 md:px-10 md:pb-14">
            <div>
              <p className="kicker mb-6">{tr(ventures.kicker)}</p>
              <h2 className="display text-[clamp(56px,11vw,190px)]">{v.name}</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="flex items-end gap-5 md:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={media.vr} alt="Gerardo Escudero Samara with a VR headset" className="hud-corners hidden h-[30svh] w-auto border border-[#f5b941]/30 object-cover md:block" />
                <div>
                  <p className="kicker !text-white/90">Gerardo Escudero Samara</p>
                  <p className="kicker mt-2">{tr(v.role)}</p>
                  {v.where && <p className="hud-mono mt-3 text-white/50">{v.where}</p>}
                </div>
              </div>
              <p className="text-[16px] leading-relaxed text-white/70 md:col-span-5 md:col-start-8 md:text-[18px]">{tr(v.description!)}</p>
            </div>
          </div>

          <p data-v="enter" className="kicker pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center !text-[13px] !text-white opacity-0">{tr(ventures.enter)}</p>

          {/* Worlds */}
          <div data-v="worlds" className="absolute inset-0 [clip-path:circle(0%_at_50%_50%)]">
            {ventures.worlds.map((w, i) => (
              <div key={w.id} data-v="scene" className="absolute inset-0 overflow-hidden" style={{ opacity: i === 0 ? 1 : 0 }}>
                <WorldScene id={w.id} />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_100%)]" />
                <div data-v="label" className="absolute bottom-10 left-5 opacity-0 md:bottom-14 md:left-10">
                  <p className="kicker mb-3 !text-white/80">{String(i + 1).padStart(2, '0')} / {String(ventures.worlds.length).padStart(2, '0')} · {tr(w.sub)}</p>
                  <p className="display text-[clamp(44px,8vw,140px)] drop-shadow-[0_4px_40px_rgba(0,0,0,0.5)]">{tr(w.title)}</p>
                </div>
              </div>
            ))}
            {/* HUD frame */}
            <div className="pointer-events-none absolute inset-4 md:inset-8" aria-hidden>
              {['left-0 top-0 border-l border-t', 'right-0 top-0 border-r border-t', 'left-0 bottom-0 border-l border-b', 'right-0 bottom-0 border-r border-b'].map((c) => <span key={c} className={`absolute h-8 w-8 border-white/60 ${c}`} />)}
              <span className="kicker absolute right-0 top-10 !text-[10px] !text-white/70 md:top-12">UNIVERSUM VR · LIVE</span>
            </div>
          </div>

          {/* Quote + CTA */}
          <div data-v="quote" className="invisible absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <blockquote className="display max-w-[1200px] text-[clamp(38px,6.2vw,104px)]">
              {quoteWords.map((w, i) => <span key={i} className="inline-block overflow-hidden pb-[0.14em] align-bottom"><span data-q className="inline-block">{w}&nbsp;</span></span>)}
            </blockquote>
            <div data-v="cta" className="mt-14 flex flex-col items-center gap-6">
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="btn-premium">{tr(v.cta!)} <span className="arrow">→</span></a>
              <p className="kicker">{v.name} — {tr(v.role)}</p>
            </div>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <div className="px-5 pb-10 pt-24 md:px-10">
          <p className="kicker mb-10">{tr(ventures.moreTitle)}</p>
          <div className="grid gap-px bg-[#f5b941]/20 md:grid-cols-3">
            {others.map((o) => (
              <a key={o.id} href={o.url} target="_blank" rel="noopener noreferrer" className="hud-corners group relative overflow-hidden bg-[#050505] p-8 md:p-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,rgba(255,59,47,.22),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <p className="hud-mono gold">{tr(o.role)}{o.since ? ` · ${o.since}` : ''}</p>
                <h3 className="display mt-8 text-[clamp(34px,3.6vw,60px)]">{o.name}</h3>
                <p className="mt-8 flex items-center gap-2 text-sm text-white/60 transition-colors group-hover:text-white">{tr(ventures.visit)} <span className="red">↗</span>{o.where ? <span className="ml-auto text-white/40">{o.where}</span> : null}</p>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
