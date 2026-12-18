'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

export type BookSpec = { title: string; sub: string; color: string; cover?: string | null; placeholderLabel?: string };

function coverTexture(b: BookSpec) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 1152;
  const g = c.getContext('2d')!;
  const grd = g.createLinearGradient(0, 0, 768, 1152); grd.addColorStop(0, b.color); grd.addColorStop(1, '#030303');
  g.fillStyle = grd; g.fillRect(0, 0, 768, 1152);
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2; g.strokeRect(48, 48, 672, 1056);
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.font = '500 26px "Space Grotesk Variable", sans-serif';
  g.letterSpacing = '8px'; g.fillText('GERARDO ESCUDERO SAMARA', 90, 140);
  g.fillStyle = '#fff'; g.font = '600 92px "Space Grotesk Variable", sans-serif'; g.letterSpacing = '-3px';
  const words = b.title.split(' '); let line = '', y = 640;
  const lines: string[] = [];
  words.forEach((w) => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > 590) { lines.push(line); line = w; } else line = t; });
  lines.push(line); lines.forEach((l, i) => g.fillText(l, 90, y + i * 96));
  g.fillStyle = '#ff3b2f'; g.fillRect(90, 1000, 80, 3);
  if (b.placeholderLabel) { g.fillStyle = '#ff3b2f'; g.font = '500 22px "Space Grotesk Variable", sans-serif'; g.letterSpacing = '5px'; g.fillText(b.placeholderLabel.toUpperCase(), 190, 1010); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function Book({ spec, index, total, progress }: { spec: BookSpec; index: number; total: number; progress: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  const mats = useMemo(() => {
    const cover = spec.cover ? new THREE.TextureLoader().load(spec.cover, (t) => { t.colorSpace = THREE.SRGBColorSpace; }) : coverTexture(spec);
    const paper = new THREE.MeshStandardMaterial({ color: '#e9e5dc', roughness: 0.9 });
    const board = new THREE.MeshPhysicalMaterial({ color: spec.color, roughness: 0.45, clearcoat: 0.6 });
    const front = new THREE.MeshPhysicalMaterial({ map: cover, roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.2 });
    // +x, -x, +y, -y, +z(front), -z(back)
    return [paper, board, paper, paper, front, board];
  }, [spec]);
  useFrame((s) => {
    if (!g.current) return;
    const p = progress.current ?? 0;
    const off = (index - (total - 1) / 2);
    const spread = THREE.MathUtils.smoothstep(p, 0.05, 0.5);
    const maxSpread = Math.min(2.6, s.viewport.width * 0.26);
    g.current.position.x = THREE.MathUtils.lerp(off * 0.6, off * maxSpread, spread);
    g.current.scale.setScalar(Math.min(1, s.viewport.width / 5));
    g.current.position.z = -Math.abs(off) * 0.8 * (1 - spread);
    g.current.rotation.y = -0.7 + p * (Math.PI * 2 + 0.7) - off * 0.12 * (1 - p) + Math.sin(s.clock.elapsedTime * 0.5 + index) * 0.04;
    g.current.rotation.x = 0.08 + Math.sin(s.clock.elapsedTime * 0.4 + index) * 0.03;
    g.current.position.y = Math.sin(s.clock.elapsedTime * 0.7 + index * 2) * 0.06;
  });
  return <group ref={g}><mesh material={mats}><boxGeometry args={[1.6, 2.4, 0.28]} /></mesh></group>;
}

export default function Books({ books, progress, active }: { books: BookSpec[]; progress: React.RefObject<number>; active: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0.2, 7], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <spotLight position={[2, 6, 5]} angle={0.5} penumbra={1} intensity={110} />
      <pointLight position={[-4, 0, 2]} color="#ff3b2f" intensity={12} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} position={[0, 3, 4]} scale={[6, 1, 1]} />
        <Lightformer form="rect" intensity={1} position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
      </Environment>
      {books.map((b, i) => <Book key={i} spec={b} index={i} total={books.length} progress={progress} />)}
    </Canvas>
  );
}
