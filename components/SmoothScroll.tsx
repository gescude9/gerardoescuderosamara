'use client';
/** Smooth-scrolls to a section by id (native smooth scrolling; respects reduced motion via CSS). */
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
export default function SmoothScroll() { return null; }
