'use client';
import { useEffect } from 'react';
import { ScrollTrigger } from '@/lib/motion';
import { LangProvider } from '@/lib/i18n';
import SmoothScroll from './SmoothScroll';
import Chrome from './Chrome';
import Hero from './sections/Hero';
import Story from './sections/Story';
import Recognition from './sections/Recognition';
import Speaker from './sections/Speaker';
import Education from './sections/Education';
import Press from './sections/Press';
import Future from './sections/Future';
import Contact from './sections/Contact';

import GlobalFootprint from './sections/GlobalFootprint';
import Ventures from './sections/Ventures';
import Author from './sections/Author';
// (The WebGL canvases inside these chapters are code-split individually.)

function useRefreshOnLoad() {
  useEffect(() => {
    const r = () => ScrollTrigger.refresh();
    const t = setTimeout(r, 600);
    addEventListener('load', r);
    document.fonts?.ready.then(r);
    return () => { clearTimeout(t); removeEventListener('load', r); };
  }, []);
}

export default function Experience() {
  useRefreshOnLoad();
  return (
    <LangProvider>
      <SmoothScroll />
      <Chrome />
      <main id="main">
        <Hero />
        <Story />
        <GlobalFootprint />
        <Ventures />
        <Recognition />
        <Speaker />
        <Author />
        <Education />
        <Press />
        <Future />
        <Contact />
      </main>
    </LangProvider>
  );
}
