'use client';
import { useEffect, useRef } from 'react';
import { media, story } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { gsap, useReducedMotion } from '@/lib/motion';
import { Rise, WordReveal } from '../Reveal';

export default function Story() {
  const { tr, lang } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const w = wrap.current, t = track.current; if (!w || !t || reduced) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const dist = () => t.scrollWidth - innerWidth + 80;
      const tween = gsap.to(t, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: w, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      gsap.fromTo('[data-tl=bar]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: w, start: 'top top', end: () => '+=' + dist(), scrub: true } });
      t.querySelectorAll('[data-tl=node]').forEach((n) => {
        gsap.fromTo(n, { opacity: 0.25 }, { opacity: 1, scrollTrigger: { trigger: n, containerAnimation: tween, start: 'left 75%', end: 'left 45%', scrub: true } });
      });
    });
    mm.add('(min-width: 768px)', () => {
      document.querySelectorAll<HTMLElement>('[data-gal] [data-speed]').forEach((f) => {
        const sp = parseFloat(f.dataset.speed || '1');
        gsap.fromTo(f, { y: 80 * sp }, { y: -80 * sp, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    return () => mm.revert();
  }, [reduced, lang]);

  return (
    <section id="story" className="relative bg-[#050505]">
      <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-40 md:px-10 md:pt-56">
        <p className="kicker mb-10">{tr(story.kicker)}</p>
        <Rise><h2 className="display text-[clamp(48px,9vw,150px)]">{tr(story.headline)}</h2></Rise>
        <div className="mt-24 grid gap-16 md:mt-40 md:grid-cols-12">
          <div className="md:col-span-3"><span className="hud-mono text-[#ff3b2f]">◢ {tr(story.timelineTitle)}</span></div>
          <div className="space-y-14 md:col-span-9">
            {story.lines.map((l, i) => (
              <WordReveal key={i + lang} text={tr(l)} className="font-[family-name:var(--font-display)] text-[clamp(26px,3.6vw,56px)] font-medium leading-[1.08] tracking-[-0.03em]" />
            ))}
          </div>
        </div>
        <div data-gal className="mt-28 grid grid-cols-2 gap-3 md:mt-40 md:grid-cols-4 md:gap-5">
          {media.gallery.map((g, i) => (
            <figure key={g.src} data-speed={[0.9, 1.15, 0.95, 1.25][i]} className={`hud-corners relative overflow-hidden ${i % 2 ? 'md:mt-24' : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt="Gerardo Escudero Samara" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] hover:scale-105" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(5,5,5,.7),transparent_45%)]" />
              {g.caption && <figcaption className="hud-mono absolute bottom-3 left-3 right-3 text-white/80">{tr(g.caption)}</figcaption>}
            </figure>
          ))}
        </div>
        <dl className="mt-28 grid grid-cols-2 gap-px bg-[#f5b941]/20 md:mt-40 md:grid-cols-4">
          {story.stats.map((st) => (
            <div key={st.n} className="hud-corners bg-[#050505] p-6 md:p-10">
              <dt className="sr-only">{tr(st.l)}</dt>
              <dd className="display metal text-[clamp(64px,8vw,132px)] !leading-none">{st.n}</dd>
              <dd className="mt-4 text-[13px] leading-snug text-white/60 md:text-[15px]">{tr(st.l)}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Interactive timeline */}
      <div ref={wrap} className="relative md:h-[100svh] md:overflow-hidden">
        <div className="flex h-full flex-col justify-center">
          <div className="flex flex-col gap-2 px-5 md:flex-row md:items-baseline md:justify-between md:px-10">
            <p className="kicker">{tr(story.timelineTitle)}</p>
            <p className="hud-mono text-white/40">{story.timeline[0].year} → {story.timeline[story.timeline.length - 1].year}</p>
          </div>
          <div className="relative mt-12 px-5 md:px-10">
            <div className="hairline absolute left-0 right-0 top-[7px] hidden md:block" />
            <div data-tl="bar" className="absolute left-0 right-0 top-[7px] hidden h-[2px] origin-left bg-[linear-gradient(90deg,#ff3b2f,#f5b941)] md:block" />
            <div ref={track} className="flex flex-col gap-14 md:w-max md:flex-row md:gap-0">
              {story.timeline.map((e, i) => (
                <article key={i} data-tl="node" className="group relative md:w-[30vw] md:max-w-[440px] md:pr-12">
                  <span className="relative z-10 mb-8 block h-[15px] w-[15px] rotate-45 border border-[#f5b941] bg-[#050505] transition-colors duration-500 group-hover:bg-[#ff3b2f]" aria-hidden />
                  <p className="display hot mb-4 text-[clamp(40px,4.2vw,72px)] !leading-none">{e.year}</p>
                  <p className="kicker mb-5">{tr(e.tag)}</p>
                  <h3 className="font-[family-name:var(--font-display)] text-[clamp(22px,2.2vw,34px)] font-medium leading-[1.05] tracking-[-0.02em]">{tr(e.title)}</h3>
                  <p className="mt-5 text-sm text-white/50">{e.org}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
