'use client';
import { useEffect, useRef } from 'react';
import { recognition } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { gsap, useReducedMotion } from '@/lib/motion';

export default function Recognition() {
  const { tr, lang } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const w = wrap.current, t = track.current; if (!w || !t || reduced) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const dist = () => t.scrollWidth - innerWidth;
      const tween = gsap.to(t, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: w, start: 'top top', end: () => '+=' + dist() * 1.1, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      t.querySelectorAll<HTMLElement>('[data-r=card]').forEach((c) => {
        gsap.fromTo(c.querySelector('[data-r=big]'), { xPercent: 18 }, { xPercent: -18, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    });
    return () => mm.revert();
  }, [reduced, lang]);

  return (
    <section id="recognition" className="relative border-t border-white/10">
      <div ref={wrap} className="md:h-[100svh] md:overflow-hidden">
        <div ref={track} className="flex h-full flex-col md:w-max md:flex-row">
          <div className="flex shrink-0 flex-col justify-end px-5 pb-16 pt-32 md:w-[48vw] md:px-10 md:pb-20">
            <p className="kicker mb-8">{tr(recognition.kicker)}</p>
            <h2 className="display text-[clamp(52px,7.5vw,128px)]">{tr(recognition.headline)}</h2>
          </div>
          {recognition.items.map((it, i) => (
            <article key={it.title} data-r="card" className="group relative flex shrink-0 flex-col justify-between overflow-hidden border-t border-white/10 px-5 py-12 md:h-full md:w-[30vw] md:min-w-[360px] md:border-l md:border-t-0 md:px-10 md:py-20">
              <div className="flex items-center justify-between">
                <span className="hud-mono red">{it.year || String(i + 1).padStart(2, '0')}</span>
                <span className="h-px w-16 bg-white/20 transition-all duration-700 group-hover:w-28 group-hover:bg-[#ff3b2f]" />
              </div>
              <p data-r="big" aria-hidden className="display metal my-10 whitespace-nowrap text-[clamp(64px,7.5vw,140px)] md:my-0">{it.short}</p>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-[clamp(22px,2vw,32px)] font-medium leading-tight tracking-[-0.02em]">{it.title}</h3>
                <p className="mt-3 text-white/55">{tr(it.meta)}</p>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,59,47,0.28),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </article>
          ))}
          <div className="hidden shrink-0 md:block md:w-[10vw]" />
        </div>
      </div>
      <details className="group border-t border-white/10 px-5 py-10 md:px-10">
        <summary className="flex cursor-pointer list-none items-center justify-between">
          <span className="kicker">{tr(recognition.fullTitle)} · {recognition.items.length + recognition.more.length}</span>
          <span className="red text-2xl transition-transform duration-500 group-open:rotate-45">+</span>
        </summary>
        <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
          {recognition.more.map((m, i) => (
            <li key={i} className="flex gap-4 border-t border-white/10 py-4 text-[15px] leading-snug text-white/75"><span className="gold mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#f5b941]" />{tr(m)}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
