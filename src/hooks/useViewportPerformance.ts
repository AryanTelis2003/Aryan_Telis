import { useEffect, useState } from 'react';
import { isWebGLAvailable } from '@/utils/webglDetect';

export interface ViewportPerformanceState {
  isMobile: boolean;
  isTablet: boolean;
  isFinePointer: boolean;
  webglSupported: boolean;
}

export function useViewportPerformance(): ViewportPerformanceState {
  const [state, setState] = useState<ViewportPerformanceState>(() => {
    if (typeof window === 'undefined') {
      return {
        isMobile: false,
        isTablet: false,
        isFinePointer: true,
        webglSupported: true,
      };
    }

    const width = window.innerWidth;
    const finePointer =
      window.matchMedia?.('(pointer: fine) and (hover: hover)').matches ?? true;

    return {
      isMobile: width < 768,
      isTablet: width >= 768 && width < 1024,
      isFinePointer: finePointer,
      webglSupported: isWebGLAvailable(),
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const update = () => {
      const width = window.innerWidth;
      const finePointer =
        window.matchMedia?.('(pointer: fine) and (hover: hover)').matches ?? true;

      setState((prev) => ({
        ...prev,
        isMobile: width < 768,
        isTablet: width >= 768 && width < 1024,
        isFinePointer: finePointer,
      }));
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return state;
}
