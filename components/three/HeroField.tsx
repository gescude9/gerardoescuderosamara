'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

/** Drifting dust particles + soft light shaft behind the portrait. `progress` 0..1 drives a camera push. */
function Dust({ progress }: { progress: React.RefObject<number> }) {
  const ref = useRef<THREE.Points>(null);
  const count = 1800;
  const { positions, seeds } = useMemo(() => {
    const p = new Float32Array(count * 3), s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 16;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      s[i] = Math.random();
    }
    return { positions: p, seeds: s };
  }, []);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPixel: { value: Math.min(2, typeof window !== 'undefined' ? window.devicePixelRatio : 1) } },
    vertexShader: `
      attribute float aSeed; uniform float uTime; uniform float uPixel; varying float vA; varying float vBlue; varying float aSeedF;
      void main(){
        vec3 p = position;
        p.y += mod(uTime*0.12*(0.3+aSeed) + aSeed*10.0, 10.0) - 5.0 - position.y*0.0;
        p.x += sin(uTime*0.3 + aSeed*20.0)*0.15;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (1.0 + aSeed*2.6) * uPixel * (6.0 / -mv.z);
        vA = (0.25 + 0.75*aSeed) * smoothstep(18.0, 2.0, -mv.z);
        vBlue = step(0.55, aSeed); aSeedF = aSeed;
      }`,
    fragmentShader: `
      varying float vA; varying float vBlue; varying float aSeedF;
      void main(){
        float d = length(gl_PointCoord-0.5); if(d>0.5) discard;
        float a = smoothstep(0.5,0.0,d)*vA;
        vec3 c = mix(vec3(1.0,0.9,0.8), mix(vec3(1.0,0.25,0.12), vec3(1.0,0.66,0.25), fract(aSeedF*7.0)), vBlue);
        gl_FragColor = vec4(c, a*0.75);
      }`,
  }), []);
  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    const pr = progress.current ?? 0;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 8 - pr * 5, 0.08);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.35, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 0.2, 0.04);
    state.camera.lookAt(0, 0, 0);
  });
  return (
    <points ref={ref} material={mat}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
    </points>
  );
}

function Shaft() {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
    fragmentShader: `varying vec2 vUv; uniform float uTime;
      void main(){
        float x = abs(vUv.x-0.5)*2.0;
        float cone = smoothstep(1.0, 0.0, x / (0.25 + (1.0-vUv.y)*0.75));
        float fall = pow(vUv.y, 1.4);
        float flick = 0.9 + 0.1*sin(uTime*0.7);
        gl_FragColor = vec4(vec3(1.0,0.78,0.55), cone*fall*0.16*flick);
      }`,
  }), []);
  useFrame((s) => { mat.uniforms.uTime.value = s.clock.elapsedTime; });
  return <mesh position={[0, 1.2, -3]} material={mat}><planeGeometry args={[9, 12]} /></mesh>;
}

export default function HeroField({ progress, active }: { progress: React.RefObject<number>; active: boolean }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 8], fov: 50 }} gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}>
      <Shaft />
      <Dust progress={progress} />
    </Canvas>
  );
}
