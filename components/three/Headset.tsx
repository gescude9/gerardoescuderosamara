'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

/**
 * Procedural VR headset. To use a real model later, replace <HeadsetModel/> with
 * drei's useGLTF('/models/headset.glb') and keep the same group transforms.
 */
function HeadsetModel() {
  return (
    <group>
      {/* Main body */}
      <RoundedBox args={[2.4, 1.25, 1.0]} radius={0.38} smoothness={8}>
        <meshPhysicalMaterial color="#9e1410" metalness={0.75} roughness={0.25} clearcoat={1} clearcoatRoughness={0.08} />
      </RoundedBox>
      {/* Front visor (glossy black glass) */}
      <RoundedBox args={[2.22, 1.08, 0.2]} radius={0.3} smoothness={8} position={[0, 0, 0.44]}>
        <meshPhysicalMaterial color="#050608" metalness={0.4} roughness={0.05} clearcoat={1} clearcoatRoughness={0.02} />
      </RoundedBox>
      {/* Gold trim */}
      <RoundedBox args={[2.3, 1.14, 0.06]} radius={0.3} smoothness={6} position={[0, 0, 0.36]}>
        <meshPhysicalMaterial color="#e0a83c" metalness={1} roughness={0.2} clearcoat={1} />
      </RoundedBox>
      {/* Sensor dots */}
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} position={[x, 0.28, 0.555]}><circleGeometry args={[0.05, 32]} /><meshBasicMaterial color="#1a2233" /></mesh>
      ))}
      {/* Light accent line */}
      <mesh position={[0, -0.42, 0.556]}><planeGeometry args={[0.9, 0.014]} /><meshBasicMaterial color="#ffb347" toneMapped={false} /></mesh>
      {/* Face gasket */}
      <RoundedBox args={[2.2, 1.05, 0.3]} radius={0.3} smoothness={6} position={[0, 0, -0.6]}>
        <meshStandardMaterial color="#0c0c0e" roughness={0.95} />
      </RoundedBox>
      {/* Lenses (seen from behind when it flies into the camera) */}
      {[-0.52, 0.52].map((x) => (
        <group key={x} position={[x, 0, -0.76]} rotation={[0, Math.PI, 0]}>
          <mesh><circleGeometry args={[0.36, 64]} /><meshPhysicalMaterial color="#050a18" metalness={0.6} roughness={0.08} emissive="#ff6a2a" emissiveIntensity={0.18} /></mesh>
          <mesh position={[0, 0, 0.001]}><ringGeometry args={[0.36, 0.4, 64]} /><meshStandardMaterial color="#d4a03a" metalness={1} roughness={0.25} /></mesh>
        </group>
      ))}
      {/* Strap */}
      <mesh position={[0, 0, -1.25]} rotation={[Math.PI / 2, 0, 0]} scale={[1.25, 1.3, 1]}>
        <torusGeometry args={[1.0, 0.09, 16, 96, Math.PI]} />
        <meshStandardMaterial color="#141416" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Rig({ progress }: { progress: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    const p = progress.current ?? 0; // 0..1 within headset phase
    if (!g.current) return;
    const e = THREE.MathUtils.smoothstep(p, 0.35, 1);
    const idle = s.clock.elapsedTime;
    // Rotate showcase, then turn around and fly into the camera so the lenses fill the view.
    g.current.rotation.y = THREE.MathUtils.lerp(-0.7 + Math.sin(idle * 0.4) * 0.08 + p * 1.6, Math.PI, e);
    g.current.rotation.x = THREE.MathUtils.lerp(0.15 + Math.sin(idle * 0.5) * 0.04, 0, e);
    g.current.position.z = THREE.MathUtils.lerp(0, 5.2, Math.pow(e, 1.6));
    g.current.position.y = Math.sin(idle * 0.8) * 0.05 * (1 - e);
    const fit = Math.min(1, s.viewport.aspect / 1.25);
    g.current.scale.setScalar(THREE.MathUtils.lerp(Math.max(0.55, fit), 1, e));
    s.camera.position.x = THREE.MathUtils.lerp(s.camera.position.x, s.pointer.x * 0.4 * (1 - e), 0.05);
    s.camera.lookAt(0, 0, 0);
  });
  return <group ref={g}><HeadsetModel /></group>;
}

export default function Headset({ progress, active }: { progress: React.RefObject<number>; active: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 6.5], fov: 38, near: 0.05 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-4, -1, 2]} color="#ff6a2a" intensity={24} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 1.5, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2.4} color="#ffc26b" position={[5, 1, -2]} rotation-y={-Math.PI / 2} scale={[6, 1, 1]} />
        <Lightformer form="ring" intensity={1} position={[0, -3, 4]} scale={3} />
      </Environment>
      <Rig progress={progress} />
    </Canvas>
  );
}
