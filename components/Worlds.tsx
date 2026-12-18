'use client';
/**
 * Procedural VR "worlds" for the Universum VR sequence.
 * Each scene is layered (data-l="far" | "mid" | "near") so the parent timeline can add depth parallax.
 * To swap in real footage later, set `video` on a world in WORLD_MEDIA and it renders a muted looping <video>.
 */
import { useMemo } from 'react';

export const WORLD_MEDIA: Record<string, string | null> = {
  ocean: null, rome: null, everest: null, africa: null, space: null, gaming: null, // e.g. '/media/worlds/ocean.mp4'
};

function seeded(n: number, seed = 1) {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => [r(), r(), r()] as const);
}

const full = 'absolute inset-0 h-full w-full';

function Ocean() {
  const motes = useMemo(() => seeded(70, 7), []);
  return (
    <div className={`${full} bg-[linear-gradient(180deg,#0b3a5c_0%,#06233a_35%,#020b14_80%,#010407_100%)]`}>
      <svg data-l="far" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd6ff" stopOpacity=".35" /><stop offset="1" stopColor="#9fd6ff" stopOpacity="0" /></linearGradient>
        </defs>
        {[180, 420, 700, 980, 1250].map((x, i) => <polygon key={x} points={`${x},0 ${x + 60 + i * 8},0 ${x + 260},900 ${x - 120},900`} fill="url(#ray)" opacity={0.5 - i * 0.05} />)}
      </svg>
      <svg data-l="mid" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        {/* Sunken liner bow silhouette */}
        <g fill="#03111c" opacity=".95">
          <path d="M620 900 L760 470 L800 455 L1420 520 L1460 900 Z" />
          <rect x="930" y="380" width="46" height="110" transform="rotate(4 953 435)" />
          <rect x="1080" y="392" width="46" height="120" transform="rotate(4 1103 452)" />
          <path d="M760 470 L560 380 L572 372 L790 458 Z" />
        </g>
        <g fill="#0a2a40" opacity=".7">{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={840 + i * 40} cy={560 + i * 5} r="5" />)}</g>
        <path d="M0 860 Q400 820 800 870 T1600 850 L1600 900 L0 900Z" fill="#010407" />
      </svg>
      <div data-l="near" className={full}>
        {motes.map(([x, y, s], i) => <span key={i} className="absolute rounded-full bg-[#bfe6ff]" style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: 1 + s * 3, height: 1 + s * 3, opacity: 0.15 + s * 0.4 }} />)}
      </div>
    </div>
  );
}

function Rome() {
  const tiers = [0, 1, 2];
  return (
    <div className={`${full} bg-[linear-gradient(180deg,#1b1020_0%,#5a2a22_45%,#c46a35_75%,#e8a35c_100%)]`}>
      <div data-l="far" className="absolute left-1/2 top-[52%] h-[38vmin] w-[38vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ffd9a0_0%,rgba(255,190,120,.35)_40%,transparent_70%)]" />
      <svg data-l="mid" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <g fill="#1a0d0c">
          <path d="M260 900 L260 420 Q800 330 1340 420 L1340 900 Z" />
        </g>
        {tiers.map((t) => (
          <g key={t} fill="#d77b40" opacity={0.55 - t * 0.12}>
            {Array.from({ length: 16 }, (_, i) => {
              const x = 300 + i * 64; const y = 470 + t * 120;
              return <path key={i} d={`M${x} ${y + 90} L${x} ${y + 30} Q${x + 22} ${y} ${x + 44} ${y + 30} L${x + 44} ${y + 90} Z`} />;
            })}
          </g>
        ))}
        {/* broken upper ring */}
        <path d="M260 420 L260 360 L520 330 L560 350 L700 340 L700 380 Q480 390 260 420Z" fill="#1a0d0c" />
      </svg>
      <svg data-l="near" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <path d="M0 900 L0 820 Q400 790 800 830 T1600 800 L1600 900Z" fill="#0d0605" />
        {[120, 1480].map((x) => <g key={x} fill="#0d0605"><rect x={x - 18} y="520" width="36" height="320" /><rect x={x - 30} y="505" width="60" height="18" /></g>)}
      </svg>
    </div>
  );
}

function Everest() {
  const snow = useMemo(() => seeded(90, 3), []);
  return (
    <div className={`${full} bg-[linear-gradient(180deg,#0a1630_0%,#28426f_40%,#9db4d6_80%,#dbe6f5_100%)]`}>
      <svg data-l="far" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <path d="M0 900 L0 600 L220 480 L380 560 L560 360 L700 470 L820 210 L960 420 L1080 330 L1260 520 L1400 440 L1600 560 L1600 900Z" fill="#5f7aa3" />
        <path d="M820 210 L760 330 L800 320 L830 360 L870 300 L900 330 Z" fill="#eef4ff" />
        <path d="M560 360 L520 420 L560 410 L600 430 Z" fill="#eef4ff" opacity=".8" />
      </svg>
      <svg data-l="mid" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <path d="M0 900 L0 720 L300 600 L520 700 L760 560 L1000 690 L1250 590 L1600 720 L1600 900Z" fill="#2b3f61" />
        <path d="M760 560 L700 620 L760 610 L800 640 L830 600 Z" fill="#dfe9f8" />
      </svg>
      <svg data-l="near" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <path d="M0 900 L0 820 L500 760 L900 840 L1600 780 L1600 900Z" fill="#e9f0fa" />
        {/* summit flags */}
        <g stroke="#0d1420" strokeWidth="2"><line x1="1180" y1="800" x2="1180" y2="700" /></g>
        {['#ff3b2f', '#e8e8e8', '#c94a3a', '#3a9a5c', '#e2b23a'].map((c, i) => <rect key={c} x={1182 + i * 26} y={704 + i * 6} width="22" height="16" fill={c} opacity=".85" />)}
      </svg>
      <div className={full} data-l="near">
        {snow.map(([x, y, s], i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: 1 + s * 3, height: 1 + s * 3, opacity: 0.3 + s * 0.5 }} />)}
      </div>
    </div>
  );
}

function Africa() {
  return (
    <div className={`${full} bg-[linear-gradient(180deg,#2a0f14_0%,#8a2f1c_35%,#e0782f_65%,#f6c06a_100%)]`}>
      <div data-l="far" className="absolute left-[58%] top-[58%] h-[46vmin] w-[46vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ffe2a8_0%,#ffb35c_45%,rgba(255,150,70,0)_70%)]" />
      <svg data-l="mid" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <path d="M0 900 L0 690 Q800 650 1600 690 L1600 900Z" fill="#3a140c" opacity=".7" />
        {/* giraffes */}
        <g fill="#1a0806">
          <path d="M1060 690 L1066 620 L1072 620 L1078 690 Z M1100 690 L1104 620 L1110 620 L1114 690Z M1060 625 Q1090 600 1118 625 L1130 560 L1150 470 L1162 462 L1168 470 L1150 560 L1120 630 Z" />
          <path d="M1250 700 L1254 650 L1259 650 L1262 700Z M1282 700 L1285 650 L1290 650 L1292 700Z M1250 655 Q1272 636 1294 655 L1303 610 L1316 545 L1325 540 L1328 548 L1314 612 L1292 660Z" />
        </g>
      </svg>
      <svg data-l="near" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <path d="M0 900 L0 770 Q600 730 1600 780 L1600 900Z" fill="#120403" />
        {/* acacia */}
        <g fill="#120403">
          <path d="M330 790 L340 600 L300 520 L318 516 L352 580 L380 500 L396 506 L360 610 L352 790Z" />
          <ellipse cx="300" cy="510" rx="190" ry="30" /><ellipse cx="420" cy="495" rx="150" ry="26" /><ellipse cx="360" cy="480" rx="120" ry="22" />
        </g>
      </svg>
    </div>
  );
}

function Space() {
  const stars = useMemo(() => seeded(160, 11), []);
  return (
    <div className={`${full} bg-[radial-gradient(ellipse_at_70%_30%,#0b1430_0%,#030509_60%,#000_100%)]`}>
      <div data-l="far" className={full}>
        {stars.map(([x, y, s], i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: s > 0.92 ? 2.5 : 1.2, height: s > 0.92 ? 2.5 : 1.2, opacity: 0.25 + s * 0.75 }} />)}
      </div>
      <div data-l="mid" className="absolute right-[12%] top-[16%] h-[22vmin] w-[22vmin]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#e6d3b0,#9a7b52_55%,#2a1e12_100%)]" />
        <div className="absolute left-1/2 top-1/2 h-[30%] w-[190%] -translate-x-1/2 -translate-y-1/2 rotate-[-18deg] rounded-[50%] border-[3px] border-[#d8c6a2]/60" />
      </div>
      <div data-l="near" className="absolute -bottom-[95vmin] left-1/2 h-[140vmin] w-[140vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_8%,#4f8cff_0%,#123a7a_18%,#061430_40%,#02060f_70%)] shadow-[0_-10px_80px_rgba(80,140,255,0.45)]" />
    </div>
  );
}

function Gaming() {
  return (
    <div className={`${full} overflow-hidden bg-[linear-gradient(180deg,#0a0202_0%,#1c0605_55%,#2e0a06_100%)]`}>
      <div data-l="far" className="absolute inset-x-0 top-[30%] h-px bg-[#ff3b2f] shadow-[0_0_40px_8px_rgba(255,59,47,.5)]" />
      <div data-l="mid" className="absolute inset-x-[-50%] bottom-0 top-[30%] [transform:perspective(500px)_rotateX(62deg)] [transform-origin:50%_0%]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,59,47,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,59,47,.55) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <svg data-l="near" className={full} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
        {/* Four players in headsets */}
        {[380, 680, 940, 1220].map((x, i) => (
          <g key={x} fill="#020309" transform={`translate(${x} ${640 + (i % 2) * 30}) scale(${1 + (i % 2) * 0.08})`}>
            <circle cx="0" cy="-150" r="34" />
            <rect x="-30" y="-162" width="60" height="22" rx="8" fill="#3a0c08" />
            <rect x="-24" y="-158" width="48" height="4" fill="#ff3b2f" />
            <path d="M-60 60 L-48 -100 Q0 -120 48 -100 L60 60 Z" />
            <path d="M-48 -90 L-110 -30 L-100 -18 L-40 -60Z M48 -90 L110 -40 L100 -28 L40 -60Z" />
            <rect x="-40" y="60" width="26" height="140" /><rect x="14" y="60" width="26" height="140" />
          </g>
        ))}
      </svg>
    </div>
  );
}

const SCENES: Record<string, () => React.ReactElement> = { ocean: Ocean, rome: Rome, everest: Everest, africa: Africa, space: Space, gaming: Gaming };

export function WorldScene({ id }: { id: string }) {
  const src = WORLD_MEDIA[id];
  if (src) return <video className={`${full} object-cover`} src={src} autoPlay muted loop playsInline />;
  const S = SCENES[id];
  return S ? <S /> : null;
}
