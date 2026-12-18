'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { author, links, ui } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { cyc } from '@/lib/colors';
import { useInView, useReducedMotion, useWebGL } from '@/lib/motion';
import Head from '../Head';
import { Fade } from '../Reveal';

const Books = dynamic(() => import('../three/Books'), { ssr: false });

export default function Author() {
  const { tr, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0.5);
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  const inView = useInView(root);
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => { document.fonts?.ready.then(() => setFontsReady(true)); }, []);
  useEffect(() => {
    if (reduced) return; let raf = 0; const t0 = performance.now();
    const loop = (t: number) => { progress.current = 0.55 + 0.45 * Math.sin((t - t0) / 5000); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, [reduced]);
  const specs = author.books.map((b) => ({ title: tr(b.title), sub: tr(b.sub), color: b.color, placeholderLabel: b.placeholder ? tr(ui.placeholder) : undefined }));

  return (
    <section id="author" ref={root} className="section">
      <div className="wrap">
        <Head kicker={tr(author.kicker)} title={tr(author.headline)} />
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <Fade>
            <div className="gcard h-full" style={{ '--c': '#ffc23d' } as React.CSSProperties}>
              <div className="gin relative h-[380px] md:h-[460px]">
                <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
                <div className="absolute inset-0" aria-hidden>{webgl && fontsReady && <Books key={lang} books={specs} progress={progress} active={inView && !reduced} />}</div>
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[14px] text-white/70">{tr(author.note)}</p>
                  <span className="ph-tag">{tr(ui.placeholder)} · covers</span>
                </div>
              </div>
            </div>
          </Fade>
          <div className="grid gap-5">
            <Fade delay={0.08}>
              <div className="gcard h-full" style={{ '--c': '#36e7ff' } as React.CSSProperties}>
                <div className="gin h-full p-7">
                  <p className="text-[14px] font-semibold text-white/70">{tr(author.librariesTitle)}</p>
                  <p className="display mt-2 text-[72px] text-[#36e7ff] glow-arc">{author.countries.length}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {author.countries.map((c, i) => <li key={c} className="rounded-md border px-2 py-1 text-[12px] text-white/80" style={{ borderColor: `${cyc(i)}66` }}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </Fade>
            <Fade delay={0.14}>
              <a href={links.imdb} target="_blank" rel="noopener noreferrer" className="gcard block h-full" style={{ '--c': '#ff3131' } as React.CSSProperties}>
                <div className="gin h-full bg-[radial-gradient(circle_at_85%_15%,rgba(255,49,49,.3),transparent_60%)] p-7">
                  <span className="tag" style={{ '--c': '#ff3131' } as React.CSSProperties}>{tr(author.film.meta)}</span>
                  <p className="display mt-5 text-[clamp(40px,4.2vw,60px)] text-white glow-text">{author.film.title}</p>
                  <p className="mt-4 text-[14px] font-semibold text-[#ffc23d]">{tr(author.film.cta)} →</p>
                </div>
              </a>
            </Fade>
          </div>
        </div>
      </div>
    </section>
  );
}
