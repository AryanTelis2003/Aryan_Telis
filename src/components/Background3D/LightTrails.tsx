import React, { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TRAIL_FRAGMENT_SHADER, TRAIL_VERTEX_SHADER } from './shaders';

interface LightTrailsProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

interface TrailConfig {
  points: THREE.Vector3[];
  speed: number;
  phase: number;
  colorStart: string;
  colorEnd: string;
  radius: number;
}

const TRAIL_DEFINITIONS: TrailConfig[] = [
  {
    points: [
      new THREE.Vector3(-9, 3.2, -7.5),
      new THREE.Vector3(-3, 1.4, -4.5),
      new THREE.Vector3(2.8, 0.6, -2.5),
      new THREE.Vector3(8.5, -1.6, -6.2),
    ],
    speed: 0.19,
    phase: 0.1,
    colorStart: '#22D3EE',
    colorEnd: '#8B5CF6',
    radius: 0.022,
  },
  {
    points: [
      new THREE.Vector3(10, 3.8, -8.8),
      new THREE.Vector3(4.2, 2.0, -5.2),
      new THREE.Vector3(-1.5, -0.4, -3.5),
      new THREE.Vector3(-9.5, -2.2, -7.0),
    ],
    speed: 0.14,
    phase: 0.42,
    colorStart: '#60A5FA',
    colorEnd: '#22D3EE',
    radius: 0.018,
  },
  {
    points: [
      new THREE.Vector3(-8.5, -2.6, -5.5),
      new THREE.Vector3(-2.0, -1.1, -3.2),
      new THREE.Vector3(3.4, 1.8, -4.4),
      new THREE.Vector3(9.2, 2.9, -9.5),
    ],
    speed: 0.16,
    phase: 0.73,
    colorStart: '#8B5CF6',
    colorEnd: '#A855F7',
    radius: 0.02,
  },
  {
    points: [
      new THREE.Vector3(-6.2, 4.4, -10.0),
      new THREE.Vector3(0.5, 2.5, -7.2),
      new THREE.Vector3(5.8, -0.5, -5.8),
      new THREE.Vector3(11.0, -3.0, -9.0),
    ],
    speed: 0.12,
    phase: 0.58,
    colorStart: '#22D3EE',
    colorEnd: '#60A5FA',
    radius: 0.016,
  },
  {
    points: [
      new THREE.Vector3(8.0, -3.2, -9.0),
      new THREE.Vector3(2.2, -0.8, -6.0),
      new THREE.Vector3(-3.6, 1.9, -5.4),
      new THREE.Vector3(-10.5, 3.4, -10.5),
    ],
    speed: 0.21,
    phase: 0.85,
    colorStart: '#A855F7',
    colorEnd: '#22D3EE',
    radius: 0.017,
  },
];

export const LightTrails: React.FC<LightTrailsProps> = ({ isMobile, reducedMotion }) => {
  const trails = useMemo(() => {
    const activeDefs = isMobile ? TRAIL_DEFINITIONS.slice(0, 3) : TRAIL_DEFINITIONS;
    return activeDefs.map((cfg) => {
      const curve = new THREE.CatmullRomCurve3(cfg.points);
      const geometry = new THREE.TubeGeometry(curve, isMobile ? 48 : 84, cfg.radius, 6, false);
      const material = new THREE.ShaderMaterial({
        vertexShader: TRAIL_VERTEX_SHADER,
        fragmentShader: TRAIL_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSpeed: { value: cfg.speed },
          uPhase: { value: cfg.phase },
          uMotionScale: { value: reducedMotion ? 0.1 : 1.0 },
          uColorStart: { value: new THREE.Color(cfg.colorStart) },
          uColorEnd: { value: new THREE.Color(cfg.colorEnd) },
        },
      });
      return { geometry, material };
    });
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    return () => {
      trails.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
    };
  }, [trails]);

  useFrame((state) => {
    for (const trail of trails) {
      trail.material.uniforms.uTime.value = state.clock.elapsedTime;
      trail.material.uniforms.uMotionScale.value = reducedMotion ? 0.1 : 1.0;
    }
  });

  return (
    <group>
      {trails.map((trail, index) => (
        <mesh key={index} geometry={trail.geometry} material={trail.material} />
      ))}
    </group>
  );
};
