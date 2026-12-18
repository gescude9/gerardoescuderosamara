'use client';
import '@fontsource/mrs-saint-delafield';
import { useEffect, useRef, useState } from 'react';
import { contact, links } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { cyc } from '@/lib/colors';
import Head from '../Head';
import { Fade } from '../Reveal';

export default function Contact() {
  const { tr } = useLang();
  const sig = useRef<SVGSVGElement>(null);
  const [topic, setTopic] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = sig.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('is-on'); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el); return () => io.disconnect();
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: connect to a backend (e.g. Supabase table) — no email address is exposed on the site.
    setSent(true);
  };
  const social = contact.social.map((s) => ({ label: s.label, href: links[s.key] as string | null })).filter((s) => s.href);

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Head kicker={tr(contact.kicker)} title={tr(contact.headline)} />
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <Fade>
            <div className="gcard h-full" style={{ '--c': '#36e7ff' } as React.CSSProperties}>
              <div className="gin h-full p-7">
                <h3 className="display text-[20px] text-white">{tr(contact.connect)}</h3>
                <ul className="mt-5 grid grid-cols-2 gap-3">
                  {social.map((s, i) => (
                    <li key={s.label}>
                      <a href={s.href!} target="_blank" rel="noopener noreferrer"
                        className="flex min-h-[54px] items-center justify-between rounded-xl border px-4 font-semibold text-white transition-all hover:-translate-y-0.5"
                        style={{ borderColor: `${cyc(i)}99`, background: `${cyc(i)}12`, boxShadow: `0 0 16px ${cyc(i)}2a` }}>
                        {s.label} <span style={{ color: cyc(i) }}>↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Fade>
          <Fade delay={0.08}>
            <div className="gcard h-full" style={{ '--c': '#ff3131' } as React.CSSProperties}>
              <form onSubmit={submit} className="gin grid h-full gap-4 p-7">
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Topic">
                  {contact.topics.map((t, i) => (
                    <button key={i} type="button" role="radio" aria-checked={topic === i} onClick={() => setTopic(i)}
                      className={`min-h-[40px] rounded-xl border px-3.5 text-[13px] font-semibold transition-all ${topic === i ? 'border-white bg-[linear-gradient(110deg,#ff3131,#ff7a1a)] text-white shadow-[0_0_18px_rgba(255,49,49,.55)]' : 'border-white/20 text-white/70 hover:border-[#ffc23d]'}`}>{tr(t)}</button>
                  ))}
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <label><span className="sr-only">{tr(contact.form.name)}</span><input required name="name" autoComplete="name" placeholder={tr(contact.form.name)} className="field" /></label>
                  <label><span className="sr-only">{tr(contact.form.email)}</span><input required type="email" name="email" autoComplete="email" placeholder={tr(contact.form.email)} className="field" /></label>
                </div>
                <label><span className="sr-only">{tr(contact.form.company)}</span><input name="company" autoComplete="organization" placeholder={tr(contact.form.company)} className="field" /></label>
                <label><span className="sr-only">{tr(contact.form.message)}</span><textarea required name="message" rows={4} placeholder={tr(contact.form.message)} className="field resize-none" /></label>
                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" className="btn btn-neon">{tr(contact.form.send)} →</button>
                  {sent && <p className="text-sm text-white/75" role="status">{tr(contact.form.pending)}</p>}
                </div>
              </form>
            </div>
          </Fade>
        </div>

        {/* Stylised name in a script typeface — replace with an SVG of the real signature when available. */}
        <svg ref={sig} className="signature mx-auto mt-20 h-[20vw] max-h-[220px] w-full max-w-[1100px]" viewBox="0 0 1200 260" aria-label="Gerardo Escudero Samara">
          <defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stopColor="#ff3131" /><stop offset=".5" stopColor="#ffc23d" /><stop offset="1" stopColor="#36e7ff" /></linearGradient></defs>
          <text x="50%" y="62%" textAnchor="middle" fontFamily="'Mrs Saint Delafield', cursive" fontSize="180" fill="none" stroke="url(#sg)" strokeWidth="1.6">Gerardo Escudero Samara</text>
        </svg>
      </div>
      <footer className="mx-auto mt-16 flex max-w-[1240px] flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-[13px] text-white/45 md:flex-row">
        <span>© {new Date().getFullYear()} Gerardo Escudero Samara. {tr(contact.rights)}</span>
        <span className="font-[family-name:var(--font-display)] tracking-wider">GERARDOESCUDEROSAMARA.COM</span>
      </footer>
    </section>
  );
}
