import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PARTICLE_FRAGMENT_SHADER, PARTICLE_VERTEX_SHADER } from './shaders';

interface ParticleUniverseProps {
  isMobile: boolean;
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  scrollProgressRef: React.MutableRefObject<number>;
}

export const ParticleUniverse: React.FC<ParticleUniverseProps> = ({
  isMobile,
  reducedMotion,
  mouseRef,
  scrollProgressRef,
}) => {
  const { gl } = useThree();
  const pointsRef = useRef<THREE.Points>(null);

  const count = isMobile ? 850 : 2500;

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    const colorMixes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const layer = i % 3;

      // Distribute across wide cosmic volume with 3 depth strata
      const spreadX = layer === 0 ? 18 : layer === 1 ? 26 : 36;
      const spreadY = layer === 0 ? 14 : layer === 1 ? 20 : 26;
      const zMin = layer === 0 ? -2.5 : layer === 1 ? -9.5 : -19.0;
      const zMax = layer === 0 ? 3.5 : layer === 1 ? -2.5 : -9.5;

      positions[i3] = (Math.random() - 0.5) * spreadX;
      positions[i3 + 1] = (Math.random() - 0.5) * spreadY;
      positions[i3 + 2] = zMin + Math.random() * (zMax - zMin);

      sizes[i] =
        layer === 0
          ? 0.9 + Math.random() * 1.4
          : layer === 1
            ? 0.65 + Math.random() * 1.15
            : 0.45 + Math.random() * 0.85;

      speeds[i] =
        layer === 0
          ? 0.45 + Math.random() * 0.4
          : layer === 1
            ? 0.25 + Math.random() * 0.3
            : 0.12 + Math.random() * 0.2;

      phases[i] = Math.random() * Math.PI * 2;
      colorMixes[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aColorMix', new THREE.BufferAttribute(colorMixes, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), isMobile ? 1.25 : 1.75) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uMotionScale: { value: reducedMotion ? 0.08 : 1.0 },
        uColorCyan: { value: new THREE.Color('#22D3EE') },
        uColorBlue: { value: new THREE.Color('#60A5FA') },
        uColorViolet: { value: new THREE.Color('#8B5CF6') },
        uColorWhite: { value: new THREE.Color('#F8FAFC') },
      },
    });

    return { geometry: geo, material: mat };
  }, [count, gl, isMobile, reducedMotion]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uMotionScale.value = reducedMotion ? 0.08 : 1.0;

    const targetScroll = scrollProgressRef.current;
    material.uniforms.uScroll.value = THREE.MathUtils.lerp(
      material.uniforms.uScroll.value,
      targetScroll,
      0.06
    );

    const mouseTarget = mouseRef.current;
    material.uniforms.uMouse.value.lerp(mouseTarget, 0.05);

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.012;
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
};
