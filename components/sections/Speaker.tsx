'use client';
import { useState } from 'react';
import { media, speaker } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { Fade, Rise } from '../Reveal';
import { scrollToId } from '../SmoothScroll';

export default function Speaker() {
  const { tr } = useLang();
  const [play, setPlay] = useState(false);
  return (
    <section id="speaker" className="relative px-5 py-32 md:px-10 md:py-48">
      <div className="grid gap-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="kicker mb-8">{tr(speaker.kicker)}</p>
          <Rise><h2 className="display text-[clamp(52px,8.6vw,150px)]">{tr(speaker.headline)}</h2></Rise>
        </div>
        <Fade className="relative md:col-span-4 md:col-start-9">
          <div className="hud-corners relative aspect-[4/5] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.speaker[1]} alt="Gerardo Escudero Samara speaking" loading="lazy" className="h-full w-full object-cover [filter:contrast(1.05)_saturate(1.05)]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(255,59,47,.25),transparent_50%)] mix-blend-multiply" />
          </div>
        </Fade>
      </div>

      {/* Talk: click-to-load so nothing heavy loads until the visitor asks */}
      <Fade className="hud-corners relative mt-16 aspect-video w-full overflow-hidden border border-[#f5b941]/25 bg-black md:mt-24">
        {play ? (
          <iframe src={speaker.video.embed} title={tr(speaker.video.title)} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; encrypted-media" allowFullScreen />
        ) : (
          <button onClick={() => setPlay(true)} className="group absolute inset-0 text-left" aria-label={tr(speaker.video.play)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.speaker[0]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%] opacity-70 transition-transform duration-[1.6s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,.9)_0%,rgba(5,5,5,.3)_60%,rgba(255,59,47,.15)_100%)]" />
            <div className="scanline" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff3b2f] shadow-[0_0_60px_rgba(255,59,47,.6)] transition-transform duration-500 group-hover:scale-110">
              <span className="ml-1 h-0 w-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-white" />
            </span>
            <span className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <span className="hud-mono gold block">TEDx · Minatitlán</span>
              <span className="display mt-2 block text-[clamp(28px,4vw,64px)]">“Todos somos unos genios”</span>
            </span>
          </button>
        )}
      </Fade>

      <div className="mt-24 grid gap-16 md:mt-32 md:grid-cols-12">
        <ul className="md:col-span-6">
          {speaker.topics.map((t, i) => (
            <li key={i} className="group flex items-baseline gap-6 border-t border-white/10 py-5 last:border-b">
              <span className="hud-mono red w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>
              <span className="display text-[clamp(26px,3vw,48px)] !leading-none text-white/45 transition-all duration-500 group-hover:translate-x-3 group-hover:text-white">{tr(t)}</span>
            </li>
          ))}
        </ul>
        <div className="md:col-span-5 md:col-start-8">
          <p className="kicker mb-6">{tr(speaker.stagesTitle)}</p>
          <ul className="space-y-0">
            {speaker.stages.map((s) => (
              <li key={s.name} className="border-t border-white/10 py-4 last:border-b">
                <p className="font-[family-name:var(--font-display)] text-[17px] font-medium leading-snug">{s.name}</p>
                <p className="mt-1 text-[13px] text-white/50">{s.where} · {tr(s.note)}</p>
              </li>
            ))}
          </ul>
          <button onClick={() => scrollToId('contact')} className="btn-premium mt-12">{tr(speaker.cta)} <span className="arrow">→</span></button>
        </div>
      </div>
    </section>
  );
}
