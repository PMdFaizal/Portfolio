'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function Background3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return;

    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050507);

    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6.8;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
    container.appendChild(renderer.domElement);

    const isMobile = window.innerWidth < 768;

    const createLayer = ({
      count,
      spread,
      size,
      opacity,
      driftAmp,
      driftSpeed,
      depthAmp,
      parallaxAmp,
      twinkleSpeed,
    }) => {
      const positions = new Float32Array(count * 3);
      const base = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const phases = new Float32Array(count);

      for (let i = 0; i < count; i += 1) {
        const idx = i * 3;
        const x = (Math.random() - 0.5) * spread;
        const y = (Math.random() - 0.5) * spread;
        const z = (Math.random() - 0.5) * spread;

        base[idx] = x;
        base[idx + 1] = y;
        base[idx + 2] = z;
        positions[idx] = x;
        positions[idx + 1] = y;
        positions[idx + 2] = z;

        phases[i] = Math.random() * Math.PI * 2;

        // Cool white with slight blue variance.
        const tint = 0.82 + Math.random() * 0.18;
        colors[idx] = tint;
        colors[idx + 1] = tint;
        colors[idx + 2] = Math.min(1, tint + 0.08);
      }

      const geometry = new THREE.BufferGeometry();
      const posAttr = new THREE.BufferAttribute(positions, 3);
      posAttr.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute('position', posAttr);
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size,
        transparent: true,
        opacity,
        vertexColors: true,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      return {
        points,
        geometry,
        material,
        positions,
        base,
        phases,
        driftAmp,
        driftSpeed,
        depthAmp,
        parallaxAmp,
        twinkleSpeed,
        baseOpacity: opacity,
        posAttr,
        count,
      };
    };

    const layers = [
      createLayer({
        count: isMobile ? 760 : 1400,
        spread: isMobile ? 28 : 34,
        size: isMobile ? 0.03 : 0.04,
        opacity: 0.44,
        driftAmp: 0.012,
        driftSpeed: 0.14,
        depthAmp: 0.004,
        parallaxAmp: 0.12,
        twinkleSpeed: 0.52,
      }),
      createLayer({
        count: isMobile ? 340 : 620,
        spread: isMobile ? 22 : 28,
        size: isMobile ? 0.042 : 0.055,
        opacity: 0.64,
        driftAmp: 0.022,
        driftSpeed: 0.24,
        depthAmp: 0.01,
        parallaxAmp: 0.2,
        twinkleSpeed: 0.9,
      }),
    ];

    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let pulse = 0;
    let frameId = 0;
    let last = performance.now();

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handlePointerDown = () => {
      pulse = 1;
    };

    const animate = (now) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      const t = now * 0.001;

      pulse *= Math.pow(0.1, dt);

      targetRotX = mouseY * 0.055;
      targetRotY = mouseX * 0.07;
      currentRotX += (targetRotX - currentRotX) * 0.05;
      currentRotY += (targetRotY - currentRotY) * 0.05;

      scene.rotation.x = currentRotX;
      scene.rotation.y = currentRotY;

      for (let l = 0; l < layers.length; l += 1) {
        const layer = layers[l];
        const { count, positions, base, phases, driftAmp, driftSpeed, depthAmp } = layer;

        for (let i = 0; i < count; i += 1) {
          const idx = i * 3;
          const phase = phases[i];
          positions[idx] = base[idx] + Math.sin(t * driftSpeed + phase) * driftAmp;
          positions[idx + 1] = base[idx + 1] + Math.cos(t * (driftSpeed + 0.06) + phase) * driftAmp;
          positions[idx + 2] = base[idx + 2] + Math.sin(t * (driftSpeed + 0.18) + phase) * depthAmp;
        }

        layer.posAttr.needsUpdate = true;
        layer.material.opacity = Math.min(
          0.82,
          layer.baseOpacity +
            pulse * 0.08 +
            (Math.sin(t * layer.twinkleSpeed + l * 1.9) * 0.5 + 0.5) * 0.08
        );
        layer.points.position.x += (mouseX * layer.parallaxAmp - layer.points.position.x) * 0.05;
        layer.points.position.y += (-mouseY * layer.parallaxAmp - layer.points.position.y) * 0.05;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('resize', onResize);
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frameId);
      layers.forEach((layer) => {
        layer.geometry.dispose();
        layer.material.dispose();
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0"
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    />
  );
}
