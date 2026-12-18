'use client';
import { LangProvider } from '@/lib/i18n';
import Chrome from './Chrome';
import Hero from './sections/Hero';
import Story from './sections/Story';
import GlobalFootprint from './sections/GlobalFootprint';
import Ventures from './sections/Ventures';
import Recognition from './sections/Recognition';
import Speaker from './sections/Speaker';
import Author from './sections/Author';
import Education from './sections/Education';
import Press from './sections/Press';
import Future from './sections/Future';
import Contact from './sections/Contact';

export default function Experience() {
  return (
    <LangProvider>
      <Chrome />
      <main id="main">
        <Hero />
        <Story />
        <div className="divider" />
        <GlobalFootprint />
        <div className="divider" />
        <Ventures />
        <div className="divider" />
        <Recognition />
        <div className="divider" />
        <Speaker />
        <div className="divider" />
        <Author />
        <div className="divider" />
        <Education />
        <div className="divider" />
        <Press />
        <Future />
        <Contact />
      </main>
    </LangProvider>
  );
}
