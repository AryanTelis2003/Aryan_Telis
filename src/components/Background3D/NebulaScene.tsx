import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EnergyCore } from './EnergyCore';
import { ParticleUniverse } from './ParticleUniverse';
import { EnergyWave } from './EnergyWave';
import { LightTrails } from './LightTrails';

interface NebulaSceneProps {
  isMobile: boolean;
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const CYAN_COLOR = new THREE.Color('#22D3EE');
const VIOLET_COLOR = new THREE.Color('#8B5CF6');
const BLUE_COLOR = new THREE.Color('#60A5FA');

export const NebulaScene: React.FC<NebulaSceneProps> = ({
  isMobile,
  reducedMotion,
  mouseRef,
  scrollProgressRef,
}) => {
  const { camera } = useThree();
  const primaryLightRef = useRef<THREE.PointLight>(null);
  const secondaryLightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    const scroll = scrollProgressRef.current;
    const pointer = mouseRef.current;
    const swayScale = isMobile || reducedMotion ? 0.12 : 0.42;

    // Gentle damped camera travel across scroll + subtle pointer parallax
    const targetX = pointer.x * swayScale + Math.sin(scroll * Math.PI) * 0.45;
    const targetY = pointer.y * (swayScale * 0.55) - scroll * 0.85;
    const targetZ = 7.4 - scroll * 1.4;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
    camera.lookAt(0, -scroll * 0.4, -1.5);

    // Evolve lighting hue & intensity smoothly as the user traverses sections
    if (primaryLightRef.current) {
      primaryLightRef.current.color.copy(CYAN_COLOR).lerp(VIOLET_COLOR, scroll);
      primaryLightRef.current.intensity = 2.4 + Math.sin(scroll * Math.PI) * 0.8;
    }
    if (secondaryLightRef.current) {
      secondaryLightRef.current.color.copy(VIOLET_COLOR).lerp(BLUE_COLOR, scroll);
    }
  });

  return (
    <>
      <color attach="background" args={['#050611']} />
      <fog attach="fog" args={['#050611', 9.5, 29]} />

      <ambientLight intensity={0.45} color="#A5B4CF" />
      <pointLight ref={primaryLightRef} position={[4, 3, 4]} intensity={2.4} color="#22D3EE" />
      <pointLight
        ref={secondaryLightRef}
        position={[-5, -2, -2]}
        intensity={1.9}
        color="#8B5CF6"
      />

      <ParticleUniverse
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        mouseRef={mouseRef}
        scrollProgressRef={scrollProgressRef}
      />

      <EnergyCore
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        mouseRef={mouseRef}
        scrollProgressRef={scrollProgressRef}
      />

      <EnergyWave
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        mouseRef={mouseRef}
        scrollProgressRef={scrollProgressRef}
      />

      <LightTrails isMobile={isMobile} reducedMotion={reducedMotion} />
    </>
  );
};
