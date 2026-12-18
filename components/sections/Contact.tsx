'use client';
import '@fontsource/mrs-saint-delafield';
import { useEffect, useRef, useState } from 'react';
import { contact, links, ui } from '@/content/site';
import { useLang } from '@/lib/i18n';
import { Rise } from '../Reveal';

export default function Contact() {
  const { tr } = useLang();
  const sig = useRef<SVGSVGElement>(null);
  const [topic, setTopic] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = sig.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('is-on'); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el); return () => io.disconnect();
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!links.email) { setSent(true); return; }
    const subject = `${tr(contact.topics[topic])} — ${f.get('name')}`;
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}\n${f.get('company') || ''}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const social = contact.social.map((s) => ({ label: s.label, href: links[s.key] as string | null })).filter((s) => s.href);

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 px-5 pb-10 pt-32 md:px-10 md:pt-48">
      <p className="kicker mb-8">{tr(contact.kicker)}</p>
      <Rise><h2 className="display max-w-[1300px] text-[clamp(52px,9vw,160px)]">{tr(contact.headline)}</h2></Rise>

      <div className="mt-20 grid gap-20 md:mt-32 md:grid-cols-12">
        <div className="md:col-span-5">
          <ul className="flex flex-wrap gap-2" role="radiogroup" aria-label="Topic">
            {contact.topics.map((t, i) => (
              <li key={i}>
                <button type="button" role="radio" aria-checked={topic === i} onClick={() => setTopic(i)}
                  className={`border px-4 py-2.5 text-[13px] transition-colors duration-300 ${topic === i ? 'border-[#ff3b2f] bg-[#ff3b2f] text-white' : 'border-white/20 text-white/70 hover:border-[#f5b941]'}`}>{tr(t)}</button>
              </li>
            ))}
          </ul>
          <div className="mt-14">
            {social.map((s) => s.href
              ? <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-t border-white/10 py-4 text-lg transition-colors hover:text-[#f5b941]"><span>{s.label}</span><span className="red transition-transform duration-500 group-hover:translate-x-2">↗</span></a>
              : <div key={s.label} className="flex items-center justify-between border-t border-white/10 py-5 text-lg text-white/50"><span>{s.label}</span><span className="ph-tag">{tr(ui.placeholder)}</span></div>)}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-6 md:col-span-6 md:col-start-7">
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block"><span className="sr-only">{tr(contact.form.name)}</span><input required name="name" autoComplete="name" placeholder={tr(contact.form.name)} className="field" /></label>
            <label className="block"><span className="sr-only">{tr(contact.form.email)}</span><input required type="email" name="email" autoComplete="email" placeholder={tr(contact.form.email)} className="field" /></label>
          </div>
          <label className="block"><span className="sr-only">{tr(contact.form.company)}</span><input name="company" autoComplete="organization" placeholder={tr(contact.form.company)} className="field" /></label>
          <label className="block"><span className="sr-only">{tr(contact.form.message)}</span><textarea required name="message" rows={4} placeholder={tr(contact.form.message)} className="field resize-none" /></label>
          <div className="flex flex-wrap items-center gap-6 pt-4">
            <button type="submit" className="btn-premium">{tr(contact.form.send)} <span className="arrow">→</span></button>
            {sent && <p className="text-sm text-white/70" role="status">{links.email ? tr(contact.form.sent) : tr(contact.form.pending)}</p>}
          </div>
        </form>
      </div>

      {/* Animated signature — stylised name in a script typeface. Replace with an SVG of the real signature when available. */}
      <svg ref={sig} className="signature mt-32 h-[22vw] max-h-[260px] w-full" viewBox="0 0 1200 260" aria-label="Gerardo Escudero Samara">
        <text x="50%" y="62%" textAnchor="middle" fontFamily="'Mrs Saint Delafield', cursive" fontSize="190" fill="none" stroke="#f5b941" strokeWidth="1.4">Gerardo Escudero Samara</text>
      </svg>

      <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-[12px] text-white/40 md:flex-row">
        <span>© {new Date().getFullYear()} Gerardo Escudero Samara. {tr(contact.rights)}</span>
        <span className="font-[family-name:var(--font-display)] tracking-[0.3em]">GERARDOESCUDEROSAMARA.COM</span>
      </footer>
    </section>
  );
}
