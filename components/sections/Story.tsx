'use client';
import { media, story } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { cyc, KIND_C } from '@/lib/colors';
import Head from '../Head';
import { Fade } from '../Reveal';

export default function Story() {
  const { tr } = useLang();
  return (
    <section id="story" className="section">
      <div className="wrap">
        <Head kicker={tr(story.kicker)} title={tr(story.headline)} />

        <div className="grid gap-5 md:grid-cols-2">
          {story.lines.map((l, i) => (
            <Fade key={i} delay={i * 0.06}>
              <div className="gcard h-full" style={{ '--c': cyc(i) } as React.CSSProperties}>
                <div className="gin flex items-start gap-5 p-7 md:p-9">
                  <span className="display mt-1 text-3xl" style={{ color: cyc(i) }}>{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-[19px] font-medium leading-snug text-white md:text-[22px]">{tr(l)}</p>
                </div>
              </div>
            </Fade>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {media.gallery.map((g, i) => (
            <Fade key={g.src} delay={i * 0.08}>
              <figure className="gcard" style={{ '--c': cyc(i + 2) } as React.CSSProperties}>
                <div className="gin">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt="Gerardo Escudero Samara" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(5,6,11,.75),transparent_45%)]" />
                  {g.caption && <figcaption className="hud-mono absolute bottom-3 left-3 right-3 !text-[10px] text-white">{tr(g.caption)}</figcaption>}
                </div>
              </figure>
            </Fade>
          ))}
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {story.stats.map((st, i) => (
            <Fade key={st.n} delay={i * 0.06}>
              <div className="gcard h-full" style={{ '--c': cyc(i) } as React.CSSProperties}>
                <div className="gin p-6 text-center md:p-8">
                  <dt className="sr-only">{tr(st.l)}</dt>
                  <dd className="display text-[clamp(52px,6vw,88px)]" style={{ color: cyc(i), textShadow: `0 0 30px ${cyc(i)}88` }}>{st.n}</dd>
                  <dd className="mt-3 text-[14px] leading-snug text-white/70">{tr(st.l)}</dd>
                </div>
              </div>
            </Fade>
          ))}
        </dl>

        {/* Timeline */}
        <div className="mt-24">
          <Head kicker={`${story.timeline[0].year} → ${story.timeline[story.timeline.length - 1].year}`} title={tr(story.timelineTitle)} />
          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {story.timeline.map((e, i) => {
              const c = KIND_C[e.tag.en] ?? '#ff3131';
              return (
                <Fade key={i} delay={(i % 3) * 0.06}>
                  <li className="gcard h-full" style={{ '--c': c } as React.CSSProperties}>
                    <div className="gin p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="display text-[34px]" style={{ color: c, textShadow: `0 0 22px ${c}99` }}>{e.year}</span>
                        <span className="tag" style={{ '--c': c } as React.CSSProperties}>{tr(e.tag)}</span>
                      </div>
                      <h3 className="mt-4 text-[18px] font-semibold leading-snug text-white">{tr(e.title)}</h3>
                      <p className="mt-2 text-[14px] text-white/55">{e.org}</p>
                    </div>
                  </li>
                </Fade>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
