'use client';
import { media, ui } from '@/content/site';
import { useLang } from '@/lib/i18n';

/** Portrait slot: set `media.portrait` in content/site.ts (a cut-out PNG/WebP with transparent background looks best). */
export default function Portrait({ className = '' }: { className?: string }) {
  const { tr } = useLang();
  if (media.portrait) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={media.portrait} alt="Gerardo Escudero Samara" className={`h-full w-full object-contain object-bottom ${className}`} fetchPriority="high" />;
  }
  return (
    <div className={`relative flex h-full w-full items-center justify-center ${className}`} role="img" aria-label="Portrait placeholder">
      <span className="ph-tag">{tr(ui.placeholder)} · portrait</span>
    </div>
  );
}
