'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { media, press } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { Rise } from '../Reveal';

type F = 'all' | 'video' | 'feature' | 'news';

export default function Press() {
  const { tr } = useLang();
  const [filter, setFilter] = useState<F>('all');
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const items = useMemo(() => press.items.map((p, i) => ({ ...p, i })).filter((p) => filter === 'all' || p.type === filter), [filter]);
  const counts = useMemo(() => ({ all: press.items.length, video: 0, feature: 0, news: 0, ...Object.fromEntries((['video', 'feature', 'news'] as const).map((k) => [k, press.items.filter((p) => p.type === k).length])) }), []);

  useEffect(() => {
    const el = listRef.current, p = preview.current; if (!el || !p) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => { x += (tx - x) * 0.15; y += (ty - y) * 0.15; p.style.transform = `translate3d(${x + 30}px, ${y - 110}px, 0)`; raf = requestAnimationFrame(loop); };
    el.addEventListener('pointermove', move); loop();
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  const hv = hover !== null ? press.items[hover] : null;
  return (
    <section id="press" className="relative px-5 py-32 md:px-10 md:py-48">
      <div className="mb-14 flex flex-col justify-between gap-10 md:mb-20 md:flex-row md:items-end">
        <div>
          <p className="kicker mb-8">{tr(press.kicker)}</p>
          <Rise><h2 className="display text-[clamp(52px,8vw,136px)]">{tr(press.headline)}</h2></Rise>
        </div>
        {media.mediaKit
          ? <a href={media.mediaKit} download className="btn-premium self-start md:self-auto">{tr(press.kit)} <span className="arrow">↓</span></a>
          : <span className="btn-premium self-start md:self-auto" aria-disabled="true">{tr(press.kitSoon)}</span>}
      </div>

      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter">
        {(['all', 'video', 'feature', 'news'] as F[]).map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={`hud-mono border px-4 py-2.5 transition-colors ${filter === f ? 'border-[#ff3b2f] bg-[#ff3b2f] text-white' : 'border-white/20 text-white/60 hover:border-[#f5b941]'}`}>
            {tr(press.filters[f])} <span className="opacity-60">{String(counts[f]).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      <ul ref={listRef} onPointerLeave={() => setHover(null)}>
        {items.map((p) => (
          <li key={p.url} onPointerEnter={() => setHover(p.i)} className="border-t border-white/10 last:border-b">
            <a href={p.url} target="_blank" rel="noopener noreferrer"
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 transition-colors duration-500 hover:bg-[#ff3b2f]/[0.04] md:grid-cols-[120px_200px_1fr_auto] md:py-7">
              <span className={`hud-mono hidden md:block ${p.type === 'video' ? 'red' : 'gold'}`}>{tr(press.types[p.type])}</span>
              <span className="text-[13px] text-white/50 md:text-base">{p.outlet}</span>
              <span className="col-span-2 font-[family-name:var(--font-display)] text-[clamp(19px,2.2vw,34px)] font-medium leading-tight tracking-[-0.02em] text-white/70 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white md:col-span-1">{p.title}</span>
              <span className="red row-start-1 text-right transition-transform duration-500 group-hover:translate-x-1 md:row-auto">↗</span>
            </a>
          </li>
        ))}
      </ul>

      <div ref={preview} aria-hidden className={`pointer-events-none fixed left-0 top-0 z-30 hidden h-[180px] w-[300px] overflow-hidden transition-opacity duration-300 md:block ${hv ? 'opacity-100' : 'opacity-0'}`}>
        <div className="hud-corners relative h-full w-full border border-[#f5b941]/40 bg-[linear-gradient(135deg,#2a0b07,#050505)]">
          {hv?.yt && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`https://i.ytimg.com/vi/${hv.yt}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover opacity-90" />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,5,5,.9),transparent_60%)]" />
          {hv && <div className="absolute inset-x-4 bottom-3"><p className="hud-mono gold">{hv.outlet}</p><p className="mt-1 line-clamp-2 text-sm">{hv.title}</p></div>}
          {hv?.yt && <span className="absolute left-1/2 top-[40%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff3b2f]"><span className="ml-1 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-white" /></span>}
        </div>
      </div>
    </section>
  );
}
