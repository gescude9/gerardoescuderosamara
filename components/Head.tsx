'use client';
import { Fade } from './Reveal';
/** Centered section header: kicker pill + glowing title + optional lede. */
export default function Head({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <Fade className="section-head">
      <span className="pill">{kicker}</span>
      <h2 className="section-title">{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </Fade>
  );
}
