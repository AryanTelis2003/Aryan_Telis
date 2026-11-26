import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CORE_FRAGMENT_SHADER, CORE_VERTEX_SHADER } from './shaders';

interface EnergyCoreProps {
  isMobile: boolean;
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const RING_CONFIGS = [
  { radius: 2.22, tube: 0.014, rot: [0.52, 0.22, 0.1] as const, color: '#22D3EE', speed: 0.32 },
  { radius: 2.58, tube: 0.012, rot: [-0.62, 0.45, -0.24] as const, color: '#8B5CF6', speed: -0.24 },
  { radius: 2.94, tube: 0.01, rot: [0.22, -0.72, 0.48] as const, color: '#60A5FA', speed: 0.18 },
];

export const EnergyCore: React.FC<EnergyCoreProps> = ({
  isMobile,
  reducedMotion,
  mouseRef,
  scrollProgressRef,
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Points>(null);
  const ringRefs = useRef<(THREE.Group | null)[]>([]);
  const beaconRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Custom GLSL inner plasma manifold
  const { plasmaGeometry, plasmaMaterial } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.06, isMobile ? 4 : 6);
    const mat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uMotionScale: { value: reducedMotion ? 0.1 : 1.0 },
        uDeepColor: { value: new THREE.Color('#0A1024') },
        uCyanColor: { value: new THREE.Color('#22D3EE') },
        uVioletColor: { value: new THREE.Color('#A855F7') },
      },
    });
    return { plasmaGeometry: geo, plasmaMaterial: mat };
  }, [isMobile, reducedMotion]);

  // Twisted toroidal lattice + geodesic outer shell
  const { latticeGeometry, latticeMaterial, cageGeometry, cageMaterial } = useMemo(() => {
    const lGeo = new THREE.TorusKnotGeometry(1.36, 0.18, isMobile ? 72 : 128, 16, 2, 3);
    const lMat = new THREE.MeshBasicMaterial({
      color: '#22D3EE',
      wireframe: true,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const cGeo = new THREE.IcosahedronGeometry(1.88, 1);
    const cMat = new THREE.MeshBasicMaterial({
      color: '#8B5CF6',
      wireframe: true,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return {
      latticeGeometry: lGeo,
      latticeMaterial: lMat,
      cageGeometry: cGeo,
      cageMaterial: cMat,
    };
  }, [isMobile]);

  // Orbital rings + photonic beacon nodes
  const rings = useMemo(() => {
    return RING_CONFIGS.map((cfg) => {
      const geometry = new THREE.TorusGeometry(cfg.radius, cfg.tube, 10, isMobile ? 72 : 120);
      const material = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      return { ...cfg, geometry, material };
    });
  }, [isMobile]);

  const { beaconGeometry, beaconMaterial } = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.048, 12, 12);
    const mat = new THREE.MeshBasicMaterial({
      color: '#F8FAFC',
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    return { beaconGeometry: geo, beaconMaterial: mat };
  }, []);

  // Core swirling micro-particle corona
  const { coronaGeometry, coronaMaterial } = useMemo(() => {
    const count = isMobile ? 180 : 480;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cyan = new THREE.Color('#22D3EE');
    const violet = new THREE.Color('#A855F7');
    const blue = new THREE.Color('#60A5FA');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = (i / count) * Math.PI * 12 + Math.random() * 0.5;
      const radius = 1.45 + Math.random() * 1.65;
      const spreadY = (Math.random() - 0.5) * 1.15;

      positions[i3] = Math.cos(angle) * radius;
      positions[i3 + 1] = spreadY + Math.sin(angle * 2) * 0.25;
      positions[i3 + 2] = Math.sin(angle) * radius;

      const paletteChoice = i % 3 === 0 ? cyan : i % 3 === 1 ? violet : blue;
      colors[i3] = paletteChoice.r;
      colors[i3 + 1] = paletteChoice.g;
      colors[i3 + 2] = paletteChoice.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: isMobile ? 0.045 : 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return { coronaGeometry: geo, coronaMaterial: mat };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      plasmaGeometry.dispose();
      plasmaMaterial.dispose();
      latticeGeometry.dispose();
      latticeMaterial.dispose();
      cageGeometry.dispose();
      cageMaterial.dispose();
      beaconGeometry.dispose();
      beaconMaterial.dispose();
      coronaGeometry.dispose();
      coronaMaterial.dispose();
      rings.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
    };
  }, [
    plasmaGeometry,
    plasmaMaterial,
    latticeGeometry,
    latticeMaterial,
    cageGeometry,
    cageMaterial,
    beaconGeometry,
    beaconMaterial,
    coronaGeometry,
    coronaMaterial,
    rings,
  ]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const motion = reducedMotion ? 0.1 : 1.0;
    const scroll = scrollProgressRef.current;

    plasmaMaterial.uniforms.uTime.value = t;
    plasmaMaterial.uniforms.uMotionScale.value = motion;
    plasmaMaterial.uniforms.uScroll.value = THREE.MathUtils.lerp(
      plasmaMaterial.uniforms.uScroll.value,
      scroll,
      0.06
    );

    if (rootGroupRef.current) {
      // Dynamic choreographed drift across scroll sections
      const targetX = isMobile
        ? 0.35 + Math.sin(scroll * Math.PI) * 0.25
        : Math.cos(scroll * Math.PI * 1.45) * 2.18;
      const targetY = isMobile
        ? 1.65 - scroll * 1.1
        : 0.06 + Math.sin(scroll * Math.PI * 1.2) * 0.32;
      const targetZ = isMobile ? -3.15 - scroll * 2.2 : -0.45 - Math.min(scroll * 8.5, 5.2);
      const targetScale = isMobile
        ? 0.56 - scroll * 0.1
        : 0.92 - scroll * 0.2 + Math.sin(t * 0.7 * motion) * 0.018;

      rootGroupRef.current.position.x = THREE.MathUtils.lerp(
        rootGroupRef.current.position.x,
        targetX + mouseRef.current.x * (isMobile ? 0.08 : 0.26),
        0.045
      );
      rootGroupRef.current.position.y = THREE.MathUtils.lerp(
        rootGroupRef.current.position.y,
        targetY + mouseRef.current.y * (isMobile ? 0.05 : 0.16),
        0.045
      );
      rootGroupRef.current.position.z = THREE.MathUtils.lerp(
        rootGroupRef.current.position.z,
        targetZ,
        0.045
      );

      rootGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootGroupRef.current.scale.x, targetScale, 0.05)
      );

      if (!reducedMotion) {
        rootGroupRef.current.rotation.y += delta * 0.09;
      }
    }

    // Soften core wireframe intensity below the Hero so section headings remain razor-sharp
    const contentDim = THREE.MathUtils.clamp(1.0 - scroll * 1.6, 0.42, 1.0);
    const mobileHeroDim = isMobile ? 0.78 : 1.0;
    latticeMaterial.opacity = 0.22 * contentDim * mobileHeroDim;
    cageMaterial.opacity = 0.2 * contentDim * mobileHeroDim;
    coronaMaterial.opacity = 0.72 * contentDim;

    if (latticeRef.current && !reducedMotion) {
      latticeRef.current.rotation.x += delta * 0.18;
      latticeRef.current.rotation.y -= delta * 0.24;
    }

    if (cageRef.current && !reducedMotion) {
      cageRef.current.rotation.z += delta * 0.11;
      cageRef.current.rotation.x -= delta * 0.08;
    }

    if (coronaRef.current && !reducedMotion) {
      coronaRef.current.rotation.y -= delta * 0.14;
      coronaRef.current.rotation.z = Math.sin(t * 0.25) * 0.18;
    }

    rings.forEach((cfg, idx) => {
      cfg.material.opacity = 0.45 * contentDim * mobileHeroDim;
      const ringGroup = ringRefs.current[idx];
      if (ringGroup && !reducedMotion) {
        ringGroup.rotation.z += delta * cfg.speed;
      }
      const beacon = beaconRefs.current[idx];
      if (beacon) {
        const angle = t * (0.7 + idx * 0.25) * motion + idx * 2.1;
        beacon.position.set(Math.cos(angle) * cfg.radius, Math.sin(angle) * cfg.radius, 0);
      }
    });
  });

  return (
    <group ref={rootGroupRef} position={isMobile ? [0.35, 1.65, -3.15] : [2.18, 0.06, -0.45]}>
      {/* Organic Fresnel Quantum Manifold */}
      <mesh geometry={plasmaGeometry} material={plasmaMaterial} />

      {/* Counter-Rotating Toroidal Lattice */}
      <mesh ref={latticeRef} geometry={latticeGeometry} material={latticeMaterial} />

      {/* Geodesic Outer Cage */}
      <mesh ref={cageRef} geometry={cageGeometry} material={cageMaterial} />

      {/* Inclined Gyroscopic Orbital Energy Rings & Photonic Beacons */}
      {rings.map((ring, idx) => (
        <group
          key={idx}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          rotation={[ring.rot[0], ring.rot[1], ring.rot[2]]}
        >
          <mesh geometry={ring.geometry} material={ring.material} />
          <mesh
            ref={(el) => {
              beaconRefs.current[idx] = el;
            }}
            geometry={beaconGeometry}
            material={beaconMaterial}
          />
        </group>
      ))}

      {/* Accretion Particle Corona */}
      <points ref={coronaRef} geometry={coronaGeometry} material={coronaMaterial} />
    </group>
  );
};
