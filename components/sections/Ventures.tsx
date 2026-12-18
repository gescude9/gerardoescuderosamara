'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { media, ventures } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { cyc } from '@/lib/colors';
import { useInView, useReducedMotion, useWebGL } from '@/lib/motion';
import Head from '../Head';
import { Fade } from '../Reveal';
import { WorldScene } from '../Worlds';

const Headset = dynamic(() => import('../three/Headset'), { ssr: false });

export default function Ventures() {
  const { tr } = useLang();
  const root = useRef<HTMLElement>(null);
  const hp = useRef(0);
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const inView = useInView(root);
  const v = ventures.list[0];
  const others = ventures.list.slice(1);

  // Gentle showcase rotation (never reaches the fly-in range of the headset rig).
  useEffect(() => {
    if (reduced) return; let raf = 0; const t0 = performance.now();
    const loop = (t: number) => { hp.current = 0.12 + 0.12 * Math.sin((t - t0) / 2200); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <section id="ventures" ref={root} className="section">
      <div className="wrap">
        <Head kicker={tr(ventures.kicker)} title={tr(ventures.headline)} />

        {/* Flagship */}
        <Fade>
          <div className="gcard" style={{ '--c': '#ff3131' } as React.CSSProperties}>
            <div className="gin grid lg:grid-cols-2">
              <div className="relative min-h-[340px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_55%,rgba(255,49,49,.35),transparent_65%)] lg:min-h-[520px]">
                <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
                <div className="absolute inset-0" aria-hidden>{webgl && <Headset progress={hp} active={inView && !reduced} />}</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={media.vr} alt="Gerardo Escudero Samara with a VR headset" loading="lazy" className="absolute bottom-4 left-4 h-32 w-24 rounded-xl border-2 border-[#ffc23d] object-cover shadow-[0_0_20px_rgba(255,194,61,.5)] md:h-40 md:w-32" />
              </div>
              <div className="flex flex-col justify-center p-7 md:p-12">
                <span className="tag" style={{ '--c': '#ffc23d' } as React.CSSProperties}>{tr(v.role)}</span>
                <h3 className="display mt-4 text-[clamp(40px,5vw,72px)] text-white glow-text">{v.name}</h3>
                {v.where && <p className="mt-2 text-[14px] font-semibold tracking-wide text-[#36e7ff]">{v.where}</p>}
                <p className="mt-5 text-[17px] leading-relaxed text-white/75">{tr(v.description!)}</p>
                <blockquote className="mt-7 border-l-4 border-[#ff3131] pl-5 text-[22px] font-semibold leading-snug text-white md:text-[26px]">“{tr(v.statement!)}”</blockquote>
                <div className="mt-8"><a href={v.url} target="_blank" rel="noopener noreferrer" className="btn btn-neon">{tr(v.cta!)} →</a></div>
              </div>
            </div>
          </div>
        </Fade>

        {/* Worlds */}
        <h3 className="display mt-16 text-center text-[clamp(22px,2.6vw,34px)] text-white glow-arc">{tr(ventures.worldsTitle)}</h3>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {ventures.worlds.map((w, i) => (
            <Fade key={w.id} delay={(i % 3) * 0.07}>
              <div className="gcard group" style={{ '--c': cyc(i) } as React.CSSProperties}>
                <div className="gin aspect-[4/3]">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><WorldScene id={w.id} /></div>
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,6,11,.85),transparent_55%)]" />
                  <div className="absolute bottom-3 left-4 right-4 md:bottom-5 md:left-5">
                    <p className="hud-mono !text-[10px]" style={{ color: cyc(i) }}>{tr(w.sub)}</p>
                    <p className="display mt-1 text-[clamp(16px,2vw,26px)] text-white">{tr(w.title)}</p>
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>

        {/* More ventures */}
        {others.length > 0 && (
          <>
            <h3 className="display mt-16 text-center text-[clamp(22px,2.6vw,34px)] text-white glow-arc">{tr(ventures.moreTitle)}</h3>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {others.map((o, i) => (
                <Fade key={o.id} delay={i * 0.07}>
                  <a href={o.url} target="_blank" rel="noopener noreferrer" className="gcard block h-full" style={{ '--c': cyc(i + 1) } as React.CSSProperties}>
                    <div className="gin flex h-full flex-col p-7">
                      <span className="tag self-start" style={{ '--c': cyc(i + 1) } as React.CSSProperties}>{tr(o.role)}{o.since ? ` · ${o.since}` : ''}</span>
                      <h4 className="display mt-6 text-[clamp(26px,2.6vw,38px)] text-white">{o.name}</h4>
                      <p className="mt-auto flex items-center gap-2 pt-8 text-[14px] font-semibold" style={{ color: cyc(i + 1) }}>{tr(ventures.visit)} →{o.where ? <span className="ml-auto font-normal text-white/45">{o.where}</span> : null}</p>
                    </div>
                  </a>
                </Fade>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
