'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { globe, type LocationKind } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { useInView, useReducedMotion, useWebGL } from '@/lib/motion';
import Head from '../Head';
import { Fade } from '../Reveal';

const Globe = dynamic(() => import('../three/Globe'), { ssr: false });
const COLORS: Record<LocationKind, string> = { business: '#ffc23d', historical: '#36e7ff', program: '#ff3131' };

function KindIcon({ kind }: { kind: LocationKind }) {
  const c = COLORS[kind];
  if (kind === 'program') return <span className="inline-block h-2.5 w-2.5 rotate-45" style={{ background: c, boxShadow: `0 0 8px ${c}` }} aria-hidden />;
  if (kind === 'historical') return <span className="inline-block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: c, boxShadow: `0 0 8px ${c}` }} aria-hidden />;
  return <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} aria-hidden />;
}

export default function GlobalFootprint() {
  const { tr } = useLang();
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  const inView = useInView(root);
  const ALL = globe.locations;
  const tour = ALL.filter((l) => l.tour);
  const others = ALL.filter((l) => !l.tour);
  const [activeId, setActiveId] = useState(tour[0].id);
  const [auto, setAuto] = useState(true);
  const kinds = (Object.keys(globe.legend) as LocationKind[]).filter((k) => ALL.some((l) => l.kind === k));

  useEffect(() => {
    if (!auto || !inView || reduced) return;
    const t = setInterval(() => setActiveId((id) => tour[(tour.findIndex((x) => x.id === id) + 1) % tour.length].id), 4200);
    return () => clearInterval(t);
  }, [auto, inView, reduced, tour]);

  const pick = (id: string) => { setAuto(false); setActiveId(id); };
  const cur = ALL.find((l) => l.id === activeId)!;

  return (
    <section id="globe" ref={root} className="section overflow-hidden">
      <div className="wrap">
        <Head kicker={tr(globe.kicker)} title={tr(globe.headline)} />
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Fade className="relative mx-auto aspect-square w-full max-w-[640px]">
            <div className="absolute inset-[6%] rounded-full shadow-[0_0_80px_rgba(255,49,49,.25),0_0_0_1px_rgba(54,231,255,.25)]" aria-hidden />
            <div className="absolute inset-0" style={{ animation: 'spin 60s linear infinite' }} aria-hidden>
              <svg viewBox="0 0 200 200" className="h-full w-full"><circle cx="100" cy="100" r="97" fill="none" stroke="#36e7ff" strokeOpacity=".35" strokeWidth=".4" strokeDasharray="1 3" /><circle cx="100" cy="100" r="99" fill="none" stroke="#ffc23d" strokeOpacity=".5" strokeWidth=".5" strokeDasharray="30 10 4 10" /></svg>
            </div>
            <div className="absolute inset-0">
              {webgl && <Globe points={ALL} activeId={activeId} progress={progress} active={inView && !reduced} />}
              {webgl === false && <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a0d0a,#05060b_70%)]" />}
            </div>
            <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 text-center" aria-live="polite">
              <p className="display text-[clamp(26px,3.4vw,44px)] text-white glow-text">{cur.city}</p>
              <p className="mt-1 text-[13px] text-white/70">{tr(cur.country)}</p>
            </div>
          </Fade>

          <div>
            <ul className="grid gap-3">
              {tour.map((l) => {
                const c = COLORS[l.kind]; const on = l.id === activeId;
                return (
                  <li key={l.id}>
                    <button onClick={() => pick(l.id)} aria-pressed={on}
                      className="w-full rounded-2xl border p-4 text-left transition-all duration-300 md:p-5"
                      style={{ borderColor: on ? c : 'rgba(255,255,255,.12)', background: on ? `${c}1a` : 'rgba(255,255,255,.02)', boxShadow: on ? `0 0 26px ${c}55, inset 0 0 20px ${c}22` : 'none' }}>
                      <span className="flex items-center justify-between gap-3">
                        <span className="display text-[20px] text-white md:text-[24px]">{l.city}</span>
                        <span className="tag" style={{ '--c': c } as React.CSSProperties}>{tr(globe.legend[l.kind])}</span>
                      </span>
                      <span className="mt-2 block text-[14px] leading-snug text-white/65">{tr(l.note)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="hud-mono mt-6 text-white/55"><span className="text-[#ff3131]">+{others.length}</span> {tr(globe.citiesLabel)}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((l) => (
                <li key={l.id}><button onClick={() => pick(l.id)} title={tr(l.note)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[12px] transition-colors ${l.id === activeId ? 'border-[#ff3131] bg-[#ff3131]/15 text-white' : 'border-white/12 text-white/60 hover:border-[#36e7ff] hover:text-white'}`}>{l.city}</button></li>
              ))}
            </ul>
            {cur && !cur.tour && <p className="mt-4 rounded-xl border border-[#ff3131]/40 bg-[#ff3131]/10 p-3 text-[14px] text-white/85">{cur.city}: {tr(cur.note)}</p>}
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
              {kinds.map((k) => <li key={k} className="flex items-center gap-2 text-[13px] text-white/65"><KindIcon kind={k} /> {tr(globe.legend[k])}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
