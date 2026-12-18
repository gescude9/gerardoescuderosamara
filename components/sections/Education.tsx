'use client';
import { education } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { Fade, Rise } from '../Reveal';

export default function Education() {
  const { tr } = useLang();
  return (
    <section id="education" className="relative px-5 py-32 md:px-10 md:py-48">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="kicker mb-8">{tr(education.kicker)}</p>
          <Rise><h2 className="display text-[clamp(48px,6vw,96px)]">{tr(education.headline)}</h2></Rise>
        </div>
        <ol className="md:col-span-8">
          {education.items.map((e, i) => (
            <Fade key={i} delay={i * 0.05} y={20}>
              <li className="group grid grid-cols-[40px_1fr] items-baseline gap-4 border-t border-white/10 py-8 last:border-b md:grid-cols-[60px_1fr_auto]">
                <span className="kicker">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-[family-name:var(--font-display)] text-[clamp(24px,2.6vw,40px)] font-medium tracking-[-0.02em] transition-colors duration-500 group-hover:text-[#f5b941]">{tr(e.degree)}</span>
                <span className="col-start-2 text-white/60 md:col-start-auto md:max-w-[280px] md:text-right">{e.school}<span className="hud-mono mt-1 block text-white/35">{e.where}</span></span>
              </li>
            </Fade>
          ))}
        </ol>
      </div>
      <div className="mt-20 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7 md:col-start-5">
          <p className="kicker mb-5">{tr(education.programsTitle)}</p>
          <ul>{education.programs.map((p) => <li key={p} className="border-t border-white/10 py-3 text-white/70">{p}</li>)}</ul>
          <p className="kicker mb-3 mt-12">{tr(education.languagesTitle)}</p>
          <p className="display text-[clamp(24px,2.6vw,40px)]">{tr(education.languages)}</p>
        </div>
      </div>
    </section>
  );
}
