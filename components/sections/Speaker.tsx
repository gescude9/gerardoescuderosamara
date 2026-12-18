'use client';
import { useState } from 'react';
import { media, speaker } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { cyc } from '@/lib/colors';
import Head from '../Head';
import { Fade } from '../Reveal';
import { scrollToId } from '../SmoothScroll';

export default function Speaker() {
  const { tr } = useLang();
  const [play, setPlay] = useState(false);
  return (
    <section id="speaker" className="section">
      <div className="wrap">
        <Head kicker={tr(speaker.kicker)} title={tr(speaker.headline)} />

        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <Fade>
            <div className="gcard" style={{ '--c': '#ff3131' } as React.CSSProperties}>
              <div className="gin aspect-video">
                {play ? (
                  <iframe src={speaker.video.embed} title={tr(speaker.video.title)} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; encrypted-media" allowFullScreen />
                ) : (
                  <button onClick={() => setPlay(true)} className="group absolute inset-0 text-left" aria-label={tr(speaker.video.play)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={media.speaker[0]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,6,11,.85),rgba(5,6,11,.2)_65%)]" />
                    <div className="scanline" />
                    <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ff3131] shadow-[0_0_0_6px_rgba(255,49,49,.25),0_0_50px_rgba(255,49,49,.8)] transition-transform group-hover:scale-110">
                      <span className="ml-1 h-0 w-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-white" />
                    </span>
                    <span className="absolute bottom-5 left-5 md:bottom-8 md:left-8">
                      <span className="tag" style={{ '--c': '#36e7ff' } as React.CSSProperties}>TEDx · Minatitlán</span>
                      <span className="display mt-3 block text-[clamp(24px,3vw,44px)] text-white">“Todos somos unos genios”</span>
                    </span>
                  </button>
                )}
              </div>
            </div>
          </Fade>
          <Fade delay={0.1}>
            <div className="gcard h-full" style={{ '--c': '#ffc23d' } as React.CSSProperties}>
              <div className="gin h-full min-h-[300px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={media.speaker[1]} alt="Gerardo Escudero Samara speaking" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            </div>
          </Fade>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="display mb-5 text-[22px] text-white glow-arc">{tr(speaker.topicsTitle)}</h3>
            <ul className="flex flex-wrap gap-3">
              {speaker.topics.map((t, i) => (
                <li key={i} className="rounded-xl border px-4 py-3 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5"
                  style={{ borderColor: `${cyc(i)}aa`, background: `${cyc(i)}14`, boxShadow: `0 0 16px ${cyc(i)}33` }}>{tr(t)}</li>
              ))}
            </ul>
            <button onClick={() => scrollToId('contact')} className="btn btn-neon mt-8">{tr(speaker.cta)}</button>
          </div>
          <div>
            <h3 className="display mb-5 text-[22px] text-white glow-arc">{tr(speaker.stagesTitle)}</h3>
            <ul className="grid gap-2.5">
              {speaker.stages.map((s, i) => (
                <li key={s.name} className="rounded-xl border border-white/10 bg-white/[0.02] p-4" style={{ borderLeft: `3px solid ${cyc(i)}` }}>
                  <p className="font-semibold leading-snug text-white">{s.name}</p>
                  <p className="mt-1 text-[13px] text-white/55">{s.where} · {tr(s.note)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
