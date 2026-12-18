'use client';
import { recognition } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { cyc } from '@/lib/colors';
import Head from '../Head';
import { Fade } from '../Reveal';

export default function Recognition() {
  const { tr } = useLang();
  return (
    <section id="recognition" className="section">
      <div className="wrap">
        <Head kicker={tr(recognition.kicker)} title={tr(recognition.headline)} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recognition.items.map((it, i) => {
            const c = cyc(i);
            return (
              <Fade key={it.title} delay={(i % 4) * 0.06}>
                <article className="gcard h-full" style={{ '--c': c } as React.CSSProperties}>
                  <div className="gin flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-full border-2" style={{ borderColor: c, boxShadow: `0 0 14px ${c}88, inset 0 0 10px ${c}55` }} aria-hidden>
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={c} strokeWidth="1.8"><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></svg>
                      </span>
                      {it.year && <span className="tag" style={{ '--c': c } as React.CSSProperties}>{it.year}</span>}
                    </div>
                    <p className="display mt-6 truncate text-[clamp(34px,3.2vw,46px)]" style={{ color: c, textShadow: `0 0 24px ${c}88` }}>{it.short}</p>
                    <h3 className="mt-3 text-[17px] font-semibold leading-snug text-white">{it.title}</h3>
                    <p className="mt-2 text-[14px] leading-snug text-white/60">{tr(it.meta)}</p>
                  </div>
                </article>
              </Fade>
            );
          })}
        </div>

        <details className="group mt-10 rounded-2xl border border-white/12 bg-white/[0.02] p-5 md:p-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="display text-[18px] text-white md:text-[22px]">{tr(recognition.fullTitle)} <span className="text-[#ffc23d]">· {recognition.items.length + recognition.more.length}</span></span>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#ff3131] text-xl text-[#ff3131] shadow-[0_0_14px_rgba(255,49,49,.45)] transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {recognition.more.map((m, i) => (
              <li key={i} className="flex gap-3 border-t border-white/10 py-3.5 text-[15px] leading-snug text-white/80"><span className="mt-1.5 h-2 w-2 shrink-0 rotate-45" style={{ background: cyc(i), boxShadow: `0 0 8px ${cyc(i)}` }} />{tr(m)}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
