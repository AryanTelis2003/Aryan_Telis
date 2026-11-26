import React, { Component, ReactNode, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { NebulaScene } from './NebulaScene';
import { NebulaFallback } from './NebulaFallback';

interface Background3DProps {
  isMobile: boolean;
  webglSupported: boolean;
  reducedMotion: boolean;
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const Background3D: React.FC<Background3DProps> = ({
  isMobile,
  webglSupported,
  reducedMotion,
}) => {
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      mouseRef.current.set(x, y);
    };

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    };

    handleScroll();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile]);

  if (!webglSupported) {
    return <NebulaFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<NebulaFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 7.4], fov: isMobile ? 54 : 46, near: 0.1, far: 60 }}
          gl={{
            antialias: !isMobile,
            alpha: false,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
          }}
        >
          <NebulaScene
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            mouseRef={mouseRef}
            scrollProgressRef={scrollProgressRef}
          />
        </Canvas>
        {/* Subtle readability vignette over edges while keeping center 3D brilliance crisp */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 42%, rgba(5,6,17,0) 0%, rgba(5,6,17,0.38) 60%, rgba(5,6,17,0.72) 100%)',
          }}
        />
      </div>
    </CanvasErrorBoundary>
  );
};
