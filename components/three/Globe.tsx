'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { LocationKind } from '@/content/site';

export type GlobePoint = { id: string; lat: number; lon: number; kind: LocationKind; tour?: boolean };
const R = 2;
const D = Math.PI / 180;
export const toVec = (lat: number, lon: number, r = R) =>
  new THREE.Vector3(r * Math.cos(lat * D) * Math.sin(lon * D), r * Math.sin(lat * D), r * Math.cos(lat * D) * Math.cos(lon * D));

export const KIND_COLOR: Record<LocationKind, string> = { business: '#f5b941', historical: '#c9b8a6', program: '#ff3b2f' };

function Land() {
  const [pos, setPos] = useState<Float32Array | null>(null);
  useEffect(() => {
    fetch('data/land-dots.json').then((r) => r.json()).then((a: number[]) => {
      const out = new Float32Array((a.length / 2) * 3);
      for (let i = 0; i < a.length; i += 2) { const v = toVec(a[i], a[i + 1], R * 1.001); out.set([v.x, v.y, v.z], (i / 2) * 3); }
      setPos(out);
    }).catch(() => {});
  }, []);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uPx: { value: Math.min(2, typeof window !== 'undefined' ? devicePixelRatio : 1) } },
    vertexShader: `uniform float uPx; varying float vF; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); vec3 n=normalize(normalMatrix*position); vF=smoothstep(-0.1,0.6,n.z); gl_Position=projectionMatrix*mv; gl_PointSize=2.6*uPx; }`,
    fragmentShader: `varying float vF; void main(){ float d=length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor=vec4(mix(vec3(1.0,0.45,0.25), vec3(1.0,0.85,0.6), vF), (0.12+0.88*vF)*smoothstep(0.5,0.2,d)); }`,
  }), []);
  if (!pos) return null;
  return (
    <points material={mat}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
    </points>
  );
}

function Atmosphere() {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: `varying vec3 vN; void main(){ vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
    fragmentShader: `varying vec3 vN; void main(){ float i=pow(0.72-dot(vN,vec3(0,0,1.0)),3.0); gl_FragColor=vec4(1.0,0.35,0.15,1.0)*i*0.55; }`,
  }), []);
  return <mesh material={mat} scale={1.12}><sphereGeometry args={[R, 64, 64]} /></mesh>;
}

function Arc({ from, to, delay }: { from: GlobePoint; to: GlobePoint; delay: number }) {
  const { mat, line } = useMemo(() => {
    const a = toVec(from.lat, from.lon), b = toVec(to.lat, to.lon);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const lift = 1 + a.distanceTo(b) * 0.28;
    mid.normalize().multiplyScalar(R * lift);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const pts = curve.getPoints(120);
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    g.setAttribute('aT', new THREE.BufferAttribute(new Float32Array(pts.map((_, i) => i / (pts.length - 1))), 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uDraw: { value: 0 }, uColor: { value: new THREE.Color(KIND_COLOR[to.kind]) }, uAlpha: { value: to.tour ? 1 : 0.35 } },
      vertexShader: `attribute float aT; varying float vT; void main(){ vT=aT; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
      fragmentShader: `uniform float uTime; uniform float uDraw; uniform vec3 uColor; uniform float uAlpha; varying float vT;
        void main(){ if(vT>uDraw) discard; float pulse = smoothstep(0.12,0.0,abs(fract(uTime*0.25)-vT)); gl_FragColor=vec4(mix(uColor*0.6, vec3(1.0,0.95,0.8), pulse), (0.35+0.65*pulse)*uAlpha); }`,
    });
    return { geo: g, mat: m, line: new THREE.Line(g, m) };
  }, [from, to]);
  const start = useRef<number | null>(null);
  useFrame((s) => {
    if (start.current === null) start.current = s.clock.elapsedTime;
    const t = s.clock.elapsedTime - start.current - delay;
    mat.uniforms.uTime.value = s.clock.elapsedTime + delay;
    mat.uniforms.uDraw.value = Math.min(1, Math.max(0, t / 1.8));
  });
  return <primitive object={line} />;
}

function Marker({ p, active }: { p: GlobePoint; active: boolean }) {
  const sc = p.tour ? 1 : 0.55;
  const ring = useRef<THREE.Mesh>(null);
  const v = useMemo(() => toVec(p.lat, p.lon, R * 1.005), [p]);
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), v.clone().normalize()), [v]);
  const color = KIND_COLOR[p.kind];
  useFrame((s) => {
    if (!ring.current) return;
    const k = (s.clock.elapsedTime * 0.8) % 1;
    ring.current.scale.setScalar(1 + k * (active ? 3.5 : 2));
    (ring.current.material as THREE.MeshBasicMaterial).opacity = (1 - k) * (active ? 0.9 : 0.4);
  });
  return (
    <group position={v} quaternion={q} scale={sc}>
      {p.kind === 'program'
        ? <mesh rotation={[0, 0, Math.PI / 4]}><planeGeometry args={[0.07, 0.07]} /><meshBasicMaterial color={color} side={THREE.DoubleSide} /></mesh>
        : p.kind === 'historical'
          ? <mesh><ringGeometry args={[0.03, 0.045, 32]} /><meshBasicMaterial color={color} side={THREE.DoubleSide} /></mesh>
          : <mesh><circleGeometry args={[0.042, 32]} /><meshBasicMaterial color={color} side={THREE.DoubleSide} /></mesh>}
      <mesh ref={ring}><ringGeometry args={[0.05, 0.058, 48]} /><meshBasicMaterial color={color} transparent side={THREE.DoubleSide} depthWrite={false} /></mesh>
      {active && <mesh position={[0, 0, 0.25]}><cylinderGeometry args={[0.003, 0.003, 0.5, 6]} /><meshBasicMaterial color={color} /></mesh>}
    </group>
  );
}

function Scene({ points, activeId, progress }: { points: GlobePoint[]; activeId: string; progress: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  const hub = points[0];
  const idle = useRef(0);
  useFrame((s, dt) => {
    if (!g.current) return;
    const p = points.find((x) => x.id === activeId) ?? points[0];
    idle.current += dt * 0.04;
    const tY = -p.lon * D + Math.sin(idle.current) * 0.08;
    const tX = p.lat * D * 0.85;
    g.current.rotation.order = 'XYZ';
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, tY, 0.045);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, tX, 0.045);
    const z = 7.6 - (progress.current ?? 0) * 1.0;
    s.camera.position.z = THREE.MathUtils.lerp(s.camera.position.z, z, 0.05);
  });
  return (
    <group ref={g}>
      <mesh><sphereGeometry args={[R * 0.995, 64, 64]} /><meshBasicMaterial color="#0d0504" /></mesh>
      <Land />
      {points.map((p) => <Marker key={p.id} p={p} active={p.id === activeId} />)}
      {points.slice(1).map((p, i) => <Arc key={p.id} from={hub} to={p} delay={(p.tour ? 0 : 1.5) + i * 0.25} />)}
    </group>
  );
}

export default function Globe({ points, activeId, progress, active }: { points: GlobePoint[]; activeId: string; progress: React.RefObject<number>; active: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 7.6], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <Atmosphere />
      <Scene points={points} activeId={activeId} progress={progress} />
    </Canvas>
  );
}
