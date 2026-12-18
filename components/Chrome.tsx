'use client';
import { useEffect, useState } from 'react';
import { nav, ui } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { scrollToId } from './SmoothScroll';

export default function Chrome() {
  const { lang, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('vision');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 40);
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? scrollY / h : 0);
      let cur = nav[0].id;
      for (const n of nav) { const el = document.getElementById(n.id); if (el && el.getBoundingClientRect().top < innerHeight * 0.35) cur = n.id; }
      setActive(cur);
    };
    onScroll(); addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => { setOpen(false); scrollToId(id); };
  const links = nav.filter((n) => n.id !== 'vision');

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black">{tr(ui.skip)}</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#05060b]/80 shadow-[0_1px_0_rgba(255,49,49,.35),0_10px_30px_rgba(0,0,0,.4)] backdrop-blur-xl' : ''}`}>
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-4 px-4 md:px-8">
          <button onClick={() => go('vision')} className="flex items-center gap-3" aria-label="Gerardo Escudero Samara — home">
            <span className="relative grid h-9 w-9 place-items-center rounded-full border-2 border-[#36e7ff] shadow-[0_0_16px_rgba(54,231,255,.6),inset_0_0_10px_rgba(54,231,255,.5)]">
              <span className="font-[family-name:var(--font-display)] text-[12px] text-white">GES</span>
            </span>
            <span className="hidden font-[family-name:var(--font-display)] text-[13px] uppercase tracking-wide text-white sm:block">Gerardo Escudero Samara</span>
          </button>

          <nav aria-label="Sections" className="hidden items-center gap-1 xl:flex">
            {links.map((n) => (
              <button key={n.id} onClick={() => go(n.id)}
                className={`rounded-lg px-3 py-2 text-[13px] font-semibold transition-all ${active === n.id ? 'bg-[#ff3131]/15 text-white shadow-[inset_0_0_0_1px_rgba(255,49,49,.6),0_0_16px_rgba(255,49,49,.35)]' : 'text-white/65 hover:text-white'}`}>
                {tr(n.label)}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-white/20 bg-black/40 p-[3px]" role="group" aria-label="Language">
              {(['en', 'es'] as const).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                  className={`min-h-[32px] min-w-[40px] rounded-full text-[12px] font-extrabold tracking-widest transition-colors ${lang === l ? 'bg-[#ffc23d] text-[#1a0d00]' : 'text-white/70'}`}>{l.toUpperCase()}</button>
              ))}
            </div>
            <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={tr(ui.menu)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 xl:hidden">
              <span className="relative block h-3 w-5" aria-hidden>
                <span className={`absolute left-0 h-[2px] w-5 rounded bg-[#ffc23d] transition-transform ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[2px] w-5 rounded bg-[#ffc23d] transition-transform ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
              </span>
            </button>
          </div>
        </div>
        <div className="h-[2px] bg-[linear-gradient(90deg,#ff3131,#ffc23d,#36e7ff)] shadow-[0_0_10px_rgba(255,49,49,.7)]" style={{ width: `${progress * 100}%` }} aria-hidden />
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-[#05060b]/95 backdrop-blur-xl transition-opacity duration-300 xl:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={!open}>
        <nav className="grid gap-2 px-5 pt-24">
          {links.map((n, i) => (
            <button key={n.id} tabIndex={open ? 0 : -1} onClick={() => go(n.id)}
              className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left font-[family-name:var(--font-display)] text-lg uppercase ${active === n.id ? 'border-[#ff3131] bg-[#ff3131]/10 shadow-[0_0_20px_rgba(255,49,49,.35)]' : 'border-white/10'}`}>
              {tr(n.label)} <span className="text-sm text-[#36e7ff]">{String(i + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
