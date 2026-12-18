'use client';
import { education } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { cyc } from '@/lib/colors';
import Head from '../Head';
import { Fade } from '../Reveal';

export default function Education() {
  const { tr } = useLang();
  return (
    <section id="education" className="section">
      <div className="wrap">
        <Head kicker={tr(education.kicker)} title={tr(education.headline)} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {education.items.map((e, i) => (
            <Fade key={i} delay={(i % 3) * 0.06}>
              <li className="gcard h-full" style={{ '--c': cyc(i) } as React.CSSProperties}>
                <div className="gin flex h-full flex-col p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border-2" style={{ borderColor: cyc(i), boxShadow: `0 0 14px ${cyc(i)}77` }} aria-hidden>
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={cyc(i)} strokeWidth="1.8"><path d="M2 9l10-5 10 5-10 5L2 9z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></svg>
                  </span>
                  <h3 className="mt-5 text-[19px] font-semibold leading-snug text-white">{tr(e.degree)}</h3>
                  <p className="mt-2 text-[15px] text-white/75">{e.school}</p>
                  <p className="mt-auto pt-4 text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: cyc(i) }}>{e.where}</p>
                </div>
              </li>
            </Fade>
          ))}
        </ol>
        <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr]">
          <div className="rounded-2xl border border-white/12 bg-white/[0.02] p-6">
            <h3 className="display text-[18px] text-white glow-arc">{tr(education.programsTitle)}</h3>
            <ul className="mt-4 grid gap-2">{education.programs.map((p, i) => <li key={p} className="flex gap-3 text-[15px] text-white/80"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: cyc(i), boxShadow: `0 0 8px ${cyc(i)}` }} />{p}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-[#ffc23d]/40 bg-[#ffc23d]/[0.06] p-6 shadow-[0_0_24px_rgba(255,194,61,.15)]">
            <h3 className="display text-[18px] text-white">{tr(education.languagesTitle)}</h3>
            <p className="mt-4 text-[20px] font-semibold leading-snug text-[#ffc23d]">{tr(education.languages)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
