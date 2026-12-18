'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { globe, type LocationKind } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { ScrollTrigger, useInView, useReducedMotion, useWebGL } from '@/lib/motion';
import { Rise } from '../Reveal';

const Globe = dynamic(() => import('../three/Globe'), { ssr: false });
const COLORS: Record<LocationKind, string> = { business: '#f5b941', historical: '#c9b8a6', program: '#ff3b2f' };

function KindIcon({ kind }: { kind: LocationKind }) {
  if (kind === 'program') return <span className="inline-block h-2.5 w-2.5 rotate-45" style={{ background: COLORS[kind] }} aria-hidden />;
  if (kind === 'historical') return <span className="inline-block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: COLORS[kind] }} aria-hidden />;
  return <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLORS[kind] }} aria-hidden />;
}

export default function GlobalFootprint() {
  const { tr } = useLang();
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [idx, setIdx] = useState(0);
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  const inView = useInView(root);
  const ALL = globe.locations;
  const L = ALL.filter((l) => l.tour);
  const kinds = (Object.keys(globe.legend) as LocationKind[]).filter((k) => ALL.some((l) => l.kind === k));

  useEffect(() => {
    const el = root.current; if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el, start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => { progress.current = s.progress; setIdx(Math.min(L.length - 1, Math.floor(s.progress * L.length * 0.999))); },
    });
    return () => st.kill();
  }, [L.length]);

  const cur = L[idx];
  return (
    <section id="globe" ref={root} className="relative" style={{ height: `${L.length * 85 + 60}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 top-[22%] md:left-[34%] md:top-0" aria-hidden>
          {webgl && <Globe points={ALL} activeId={L[idx].id} progress={progress} active={inView && !reduced} />}
          {webgl === false && (
            <div className="flex h-full items-center justify-center"><div className="aspect-square w-[60vmin] rounded-full border border-white/15 bg-[radial-gradient(circle_at_35%_30%,#141821,#050505_70%)] shadow-[0_0_120px_rgba(255,59,47,0.15)]" /></div>
          )}
          {webgl && reduced && <div className="sr-only">Static globe</div>}
        </div>

        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between px-5 pb-8 pt-28 md:px-10 md:pb-12">
          <div className="max-w-[720px]">
            <p className="kicker mb-6">{tr(globe.kicker)}</p>
            <Rise><h2 className="display text-[clamp(40px,6.4vw,104px)]">{tr(globe.headline)}</h2></Rise>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="pointer-events-auto" aria-live="polite">
              <p className="kicker mb-3 flex items-center gap-3"><KindIcon kind={cur.kind} /> {tr(globe.legend[cur.kind])}</p>
              <div className="overflow-hidden">
                <p key={cur.id} className="display animate-[rise_.9s_cubic-bezier(.2,.8,.2,1)] text-[clamp(44px,7vw,120px)]">{cur.city}</p>
              </div>
              <p className="mt-3 max-w-[520px] text-white/70">{tr(cur.country)} — {tr(cur.note)}</p>
              <p className="hud-mono mt-6 text-white/45"><span className="text-[#ff3b2f]">{ALL.length}</span> {tr(globe.citiesLabel)}</p>
            </div>

            <div className="pointer-events-auto flex flex-col gap-5">
              <ol className="flex gap-2" aria-label="Locations">
                {L.map((l, i) => (
                  <li key={l.id} className="flex flex-col gap-2">
                    <span className={`block h-px w-14 transition-colors duration-500 md:w-20 ${i <= idx ? 'bg-[#ff3b2f]' : 'bg-white/20'}`} />
                    <span className={`font-[family-name:var(--font-display)] text-[10px] tracking-[0.18em] transition-opacity ${i === idx ? 'opacity-100' : 'opacity-40'}`}>{l.city.toUpperCase()}</span>
                  </li>
                ))}
              </ol>
              <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
                {kinds.map((k) => (
                  <li key={k} className="flex items-center gap-2 text-[12px] text-white/60"><KindIcon kind={k} /> {tr(globe.legend[k])}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
