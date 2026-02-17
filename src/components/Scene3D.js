'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles() {
  const count = 2500;
  const ref = useRef();
  const dummy = useRef(new THREE.Object3D());

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const purple = new THREE.Color('#a78bfa');
    const indigo = new THREE.Color('#6366f1');
    const violet = new THREE.Color('#8b5cf6');

    for (let i = 0; i < count; i++) {
      const radius = 8 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const c = [purple, indigo, violet][Math.floor(Math.random() * 3)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return [positions, colors];
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = t * 0.05;
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Ring() {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.1;
    ref.current.rotation.z = state.clock.elapsedTime * 0.05;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[4, 0.03, 16, 100]} />
      <meshBasicMaterial
        color="#6366f1"
        transparent
        opacity={0.25}
        depthWrite={false}
      />
    </mesh>
  );
}

function SecondRing() {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.12;
    ref.current.rotation.x = Math.PI / 2;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[5, 0.02, 8, 80]} />
      <meshBasicMaterial
        color="#8b5cf6"
        transparent
        opacity={0.2}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function Scene3D() {
  return (
    <>
      <color attach="background" args={['#050507']} />
      <fog attach="fog" args={['#050507', 10, 28]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#a78bfa" />
      <pointLight position={[-10, -10, 5]} intensity={0.3} color="#6366f1" />
      <Particles />
      <Ring />
      <SecondRing />
    </>
  );
}
