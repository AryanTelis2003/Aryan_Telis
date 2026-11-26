import React, { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  enabled: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ enabled }) => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        setVisible(false);
        return;
      }

      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const isHoverable = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, [data-interactive="true"]')
      );
      setInteractive(isHoverable);
    };

    const handleLeave = () => setVisible(false);

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing outer energy ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border transition-[width,height,border-color,background-color] duration-200 ${
          interactive
            ? 'h-10 w-10 border-[#22D3EE]/80 bg-[#22D3EE]/10 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
            : 'h-7 w-7 border-[#8B5CF6]/55 bg-transparent'
        }`}
      />
      {/* Glowing center dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full transition-[width,height,background-color] duration-150 ${
          interactive
            ? 'h-2 w-2 bg-[#22D3EE] shadow-[0_0_12px_#22D3EE]'
            : 'h-1.5 w-1.5 bg-[#F8FAFC] shadow-[0_0_8px_#22D3EE]'
        }`}
      />
    </div>
  );
};
