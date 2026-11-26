import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WAVE_FRAGMENT_SHADER, WAVE_VERTEX_SHADER } from './shaders';

interface EnergyWaveProps {
  isMobile: boolean;
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  scrollProgressRef: React.MutableRefObject<number>;
}

export const EnergyWave: React.FC<EnergyWaveProps> = ({
  isMobile,
  reducedMotion,
  mouseRef,
  scrollProgressRef,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const { geometry, material } = useMemo(() => {
    const segX = isMobile ? 42 : 96;
    const segY = isMobile ? 30 : 68;
    const geo = new THREE.PlaneGeometry(36, 26, segX, segY);

    const mat = new THREE.ShaderMaterial({
      vertexShader: WAVE_VERTEX_SHADER,
      fragmentShader: WAVE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uMotionScale: { value: reducedMotion ? 0.1 : 1.0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uCyanColor: { value: new THREE.Color('#22D3EE') },
        uBlueColor: { value: new THREE.Color('#60A5FA') },
        uVioletColor: { value: new THREE.Color('#8B5CF6') },
      },
    });

    return { geometry: geo, material: mat };
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uMotionScale.value = reducedMotion ? 0.1 : 1.0;

    material.uniforms.uScroll.value = THREE.MathUtils.lerp(
      material.uniforms.uScroll.value,
      scrollProgressRef.current,
      0.05
    );

    material.uniforms.uMouse.value.lerp(mouseRef.current, 0.04);

    if (meshRef.current) {
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        -3.55 + scrollProgressRef.current * 0.9,
        0.05
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={[0, -3.55, -6.5]}
      rotation={[-Math.PI * 0.43, 0, 0.06]}
    />
  );
};
