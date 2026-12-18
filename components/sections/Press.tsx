'use client';
import { useMemo, useState } from 'react';
import { media, press } from '@/content/site';
import { useLang } from '@/lib/i18n';
import Head from '../Head';

type F = 'all' | 'video' | 'feature' | 'news';
const TC: Record<string, string> = { video: '#ff3131', feature: '#ffc23d', news: '#36e7ff' };

export default function Press() {
  const { tr } = useLang();
  const [filter, setFilter] = useState<F>('all');
  const items = useMemo(() => press.items.filter((p) => filter === 'all' || p.type === filter), [filter]);
  const count = (f: F) => (f === 'all' ? press.items.length : press.items.filter((p) => p.type === f).length);

  return (
    <section id="press" className="section">
      <div className="wrap">
        <Head kicker={tr(press.kicker)} title={tr(press.headline)} />
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Filter">
          {(['all', 'video', 'feature', 'news'] as F[]).map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
              className={`min-h-[44px] rounded-xl border px-4 text-[13px] font-bold uppercase tracking-wider transition-all ${filter === f ? 'border-white bg-[linear-gradient(110deg,#ff3131,#ffc23d)] text-[#1a0400] shadow-[0_0_22px_rgba(255,49,49,.55)]' : 'border-white/20 text-white/70 hover:border-[#36e7ff] hover:text-white'}`}>
              {tr(press.filters[f])} <span className="opacity-70">{count(f)}</span>
            </button>
          ))}
          {media.mediaKit
            ? <a href={media.mediaKit} download className="btn btn-ghost !min-h-[44px]">{tr(press.kit)} ↓</a>
            : <span className="btn btn-ghost !min-h-[44px]" aria-disabled="true">{tr(press.kitSoon)}</span>}
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => {
            const c = TC[p.type];
            return (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="gcard group block h-full" style={{ '--c': c } as React.CSSProperties}>
                  <div className="gin flex h-full flex-col">
                    {p.yt && (
                      <div className="relative aspect-video overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`https://i.ytimg.com/vi/${p.yt}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105" />
                        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ff3131] shadow-[0_0_30px_rgba(255,49,49,.8)]"><span className="ml-1 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-white" /></span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="tag" style={{ '--c': c } as React.CSSProperties}>{tr(press.types[p.type])}</span>
                        <span className="text-[13px] font-semibold text-white/60">{p.outlet}</span>
                      </div>
                      <p className="mt-4 text-[17px] font-semibold leading-snug text-white">{p.title}</p>
                      <p className="mt-auto pt-4 text-[13px] font-bold" style={{ color: c }}>{tr(press.open)} ↗</p>
                    </div>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
