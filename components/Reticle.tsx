'use client';
/** Generic HUD targeting reticle: concentric rotating rings with ticks. Purely decorative. */
export default function Reticle({ className = '' }: { className?: string }) {
  const ticks = Array.from({ length: 72 });
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden>
      <g style={{ transformOrigin: 'center', animation: 'spin 40s linear infinite' }}>
        {ticks.map((_, i) => {
          const a = (i / 72) * Math.PI * 2, long = i % 6 === 0;
          const r1 = 92, r2 = long ? 84 : 88;
          return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke="#f5b941" strokeOpacity={long ? 0.9 : 0.35} strokeWidth={long ? 0.8 : 0.5} />;
        })}
      </g>
      <g style={{ transformOrigin: 'center', animation: 'spinr 24s linear infinite' }}>
        <circle r="76" fill="none" stroke="#ff3b2f" strokeOpacity=".8" strokeWidth="0.8" strokeDasharray="60 18 8 18" />
      </g>
      <g style={{ transformOrigin: 'center', animation: 'spin 14s linear infinite' }}>
        <circle r="64" fill="none" stroke="#f5b941" strokeOpacity=".5" strokeWidth="0.5" strokeDasharray="2 4" />
        <path d="M-64 0 L-56 0 M64 0 L56 0 M0 -64 L0 -56 M0 64 L0 56" stroke="#ff3b2f" strokeWidth="1" />
      </g>
      <circle r="98" fill="none" stroke="#f5b941" strokeOpacity=".18" strokeWidth="0.4" />
    </svg>
  );
}
