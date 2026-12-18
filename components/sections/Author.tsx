'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { author, links, ui } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { ScrollTrigger, useInView, useReducedMotion, useWebGL } from '@/lib/motion';
import { Rise } from '../Reveal';

const Books = dynamic(() => import('../three/Books'), { ssr: false });

export default function Author() {
  const { tr, lang } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  const inView = useInView(root);
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => { document.fonts?.ready.then(() => setFontsReady(true)); }, []);
  useEffect(() => {
    const el = root.current; if (!el) return;
    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { progress.current = s.progress; } });
    return () => st.kill();
  }, []);
  const specs = author.books.map((b) => ({ title: tr(b.title), sub: tr(b.sub), color: b.color, placeholderLabel: b.placeholder ? tr(ui.placeholder) : undefined }));

  return (
    <section id="author" className="relative border-t border-white/10">
      <div ref={root as React.RefObject<HTMLDivElement>} className="relative h-[260vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          {webgl && fontsReady && <Books key={lang} books={specs} progress={progress} active={inView && !reduced} />}
          {webgl === false && (
            <div className="flex h-full items-center justify-center gap-8">
              {specs.map((b, i) => <div key={i} className="flex aspect-[2/3] w-[22vmin] items-end border border-white/15 p-4" style={{ background: `linear-gradient(135deg, ${b.color}, #030303)` }}><span className="text-sm">{b.title}</span></div>)}
            </div>
          )}
        </div>
        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between px-5 pb-10 pt-28 md:px-10 md:pb-14">
          <div>
            <p className="kicker mb-6">{tr(author.kicker)}</p>
            <Rise><h2 className="display max-w-[900px] text-[clamp(44px,6.6vw,110px)]">{tr(author.headline)}</h2></Rise>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-white/60">{tr(author.note)}</p>
            <span className="ph-tag">{tr(ui.placeholder)} · covers</span>
          </div>
        </div>
      </div>
      </div>

      <div className="grid gap-16 px-5 pb-32 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <p className="kicker mb-6">{tr(author.librariesTitle)}</p>
          <p className="display metal text-[clamp(80px,12vw,200px)] !leading-none">{author.countries.length}</p>
          <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-white/60">
            {author.countries.map((c) => <li key={c} className="hud-mono">{c}</li>)}
          </ul>
        </div>
        <a href={links.imdb} target="_blank" rel="noopener noreferrer" className="hud-corners group relative flex flex-col justify-between overflow-hidden border border-[#ff3b2f]/30 bg-[radial-gradient(circle_at_80%_20%,rgba(255,59,47,.25),#050505_65%)] p-8 md:col-span-5 md:p-12">
          <p className="hud-mono red">{tr(author.film.meta)}</p>
          <p className="display mt-16 text-[clamp(48px,6vw,96px)] transition-colors duration-500 group-hover:text-[#f5b941]">{author.film.title}</p>
          <p className="mt-8 flex items-center gap-2 text-sm text-white/60">{tr(author.film.cta)} <span className="red">↗</span></p>
        </a>
      </div>
    </section>
  );
}
