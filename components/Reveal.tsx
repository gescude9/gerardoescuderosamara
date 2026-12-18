'use client';
import { useEffect, useRef } from 'react';
import { gsap, useReducedMotion } from '@/lib/motion';

/** Scroll-scrubbed word-by-word reveal. */
export function WordReveal({ text, className = '', start = 'top 80%', end = 'bottom 40%', as: Tag = 'p' }: { text: string; className?: string; start?: string; end?: string; as?: 'p' | 'h2' | 'h3' }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current; if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelectorAll('[data-w]'), { opacity: 0.12, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0px)', stagger: 0.08, ease: 'none', scrollTrigger: { trigger: el, start, end, scrub: true } });
    }, el);
    return () => ctx.revert();
  }, [text, reduced, start, end]);
  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => <span key={i + w} data-w aria-hidden className="inline-block whitespace-pre">{w + ' '}</span>)}
    </Tag>
  );
}

/** Masked line rise when entering viewport. */
export function Rise({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current; if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.firstElementChild, { yPercent: 105 }, { yPercent: 0, duration: 1.3, delay, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    }, el);
    return () => ctx.revert();
  }, [reduced, delay]);
  return <div ref={ref} className={`overflow-hidden ${className}`}><div>{children}</div></div>;
}

/** Fade + lift. */
export function Fade({ children, className = '', delay = 0, y = 30 }: { children: React.ReactNode; className?: string; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current; if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, y }, { opacity: 1, y: 0, duration: 1.2, delay, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    }, el);
    return () => ctx.revert();
  }, [reduced, delay, y]);
  return <div ref={ref} className={className}>{children}</div>;
}
