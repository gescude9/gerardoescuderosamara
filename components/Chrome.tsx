'use client';
import { useEffect, useRef, useState } from 'react';
import { nav, ui } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { scrollToId } from './SmoothScroll';

export default function Chrome() {
  const { lang, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? scrollY / h : 0);
      let idx = 0;
      nav.forEach((n, i) => { const el = document.getElementById(n.id); if (el && el.getBoundingClientRect().top < innerHeight * 0.5) idx = i; });
      setActive(idx);
    };
    onScroll(); addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const c = cursor.current; if (!c) return;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; const t = e.target as HTMLElement; c.classList.toggle('is-big', !!t.closest('a,button,[data-cursor]')); };
    const loop = () => { x += (tx - x) * 0.22; y += (ty - y) * 0.22; c.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', move); loop();
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 350 : 0); };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-white focus:px-4 focus:py-2 focus:text-black">{tr(ui.skip)}</a>
      <div className="grain" aria-hidden />
      <div ref={cursor} className="cursor" aria-hidden />

      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <button onClick={() => go('vision')} className="font-[family-name:var(--font-display)] text-[13px] tracking-[0.35em]" aria-label="Gerardo Escudero Samara — home">
          <span className="text-white">G</span><span className="text-[#ff3b2f]">·</span><span className="text-white">E</span><span className="text-[#ff3b2f]">·</span><span className="text-white">S</span>
        </button>
        <div className="flex items-center gap-6 md:gap-10">
          <div className="flex items-center gap-2 font-[family-name:var(--font-display)] text-[11px] tracking-[0.25em]" role="group" aria-label="Language">
            {(['en', 'es'] as const).map((l, i) => (
              <span key={l} className="flex items-center gap-2">
                {i > 0 && <span className="opacity-30">/</span>}
                <button onClick={() => setLang(l)} aria-pressed={lang === l} className={lang === l ? 'opacity-100' : 'opacity-40 hover:opacity-80'}>{l.toUpperCase()}</button>
              </span>
            ))}
          </div>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="group flex items-center gap-3 font-[family-name:var(--font-display)] text-[11px] tracking-[0.3em]">
            <span className="hidden md:inline">{open ? '✕' : tr(ui.menu).toUpperCase()}</span>
            <span className="relative block h-3 w-6" aria-hidden>
              <span className={`absolute left-0 h-px w-6 bg-[#f5b941] transition-transform duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-6 bg-[#f5b941] transition-transform duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Chapter progress rail */}
      <nav aria-label="Chapters" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
        {nav.map((n, i) => (
          <button key={n.id} onClick={() => go(n.id)} className="group flex items-center gap-3" aria-label={tr(n.label)}>
            <span className={`font-[family-name:var(--font-display)] text-[10px] tracking-[0.2em] transition-opacity duration-500 opacity-0 group-hover:opacity-80 group-focus-visible:opacity-80`}>
              {String(i + 1).padStart(2, '0')} {tr(n.label).toUpperCase()}
            </span>
            <span className={`block h-px transition-all duration-500 ${i === active ? 'w-8 bg-[#ff3b2f]' : 'w-3 bg-white/30'}`} />
          </button>
        ))}
      </nav>
      <div className="fixed bottom-0 left-0 z-40 h-[2px] bg-[linear-gradient(90deg,#ff3b2f,#f5b941)]" style={{ width: `${progress * 100}%` }} aria-hidden />
      {/* HUD readout */}
      <div className="hud-mono pointer-events-none fixed bottom-4 right-5 z-40 hidden text-white/45 md:block" aria-hidden>
        <span className="text-[#f5b941]/80">CH {String(active + 1).padStart(2, '0')}</span> · {tr(nav[active].label).toUpperCase()} · {String(Math.round(progress * 100)).padStart(3, '0')}%
      </div>
      <div className="pointer-events-none fixed inset-3 z-40 hidden md:block" aria-hidden>
        {['left-0 top-0 border-l border-t', 'right-0 top-0 border-r border-t', 'left-0 bottom-0 border-l border-b', 'right-0 bottom-0 border-r border-b'].map((c) => <span key={c} className={`absolute h-4 w-4 border-[#f5b941]/40 ${c}`} />)}
      </div>

      {/* Full-screen menu */}
      <div className={`fixed inset-0 z-[45] bg-[#050505] transition-[clip-path] duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)] ${open ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]'}`} aria-hidden={!open}>
        <div className="flex h-full flex-col justify-center px-6 md:px-20">
          <ol className="grid gap-1 md:grid-cols-2 md:gap-x-20">
            {nav.map((n, i) => (
              <li key={n.id} className="overflow-hidden">
                <button tabIndex={open ? 0 : -1} onClick={() => go(n.id)} className={`group flex items-baseline gap-4 py-1 text-left transition-transform duration-700 ${open ? 'translate-y-0' : 'translate-y-full'}`} style={{ transitionDelay: open ? `${120 + i * 40}ms` : '0ms' }}>
                  <span className="kicker w-8">{String(i + 1).padStart(2, '0')}</span>
                  <span className="display text-[clamp(32px,5.2vw,72px)] text-white/40 transition-colors duration-500 group-hover:text-[#ff3b2f]">{tr(n.label)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
