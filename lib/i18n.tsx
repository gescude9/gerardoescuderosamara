'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { L } from '@/content/site';

export type Lang = 'en' | 'es';
type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (v: L) => string };
const LangCtx = createContext<Ctx>({ lang: 'en', setLang: () => {}, tr: (v) => v.en });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    const saved = (() => { try { return localStorage.getItem('ges-lang'); } catch { return null; } })();
    const l = (q || saved) as Lang | null;
    if (l === 'en' || l === 'es') setLangState(l);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('ges-lang', l); } catch {}
  }, []);
  const tr = useCallback((v: L) => v[lang], [lang]);
  return <LangCtx.Provider value={{ lang, setLang, tr }}>{children}</LangCtx.Provider>;
}
export const useLang = () => useContext(LangCtx);
