import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete, reducedMotion }) => {
  const [progress, setProgress] = useState(18);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let rafId = 0;
    let completed = false;
    const targetDuration = reducedMotion ? 160 : 620;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / targetDuration, 1);
      const nextProgress = Math.round(18 + ratio * 82);
      setProgress(nextProgress);

      if (ratio >= 1) {
        if (!completed) {
          completed = true;
          setProgress(100);
          window.setTimeout(() => setVisible(false), reducedMotion ? 30 : 100);
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const hardFallback = window.setTimeout(() => {
      if (!completed) {
        completed = true;
        setProgress(100);
        setVisible(false);
      }
    }, reducedMotion ? 220 : 800);

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(hardFallback);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="system-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: reducedMotion ? 0.12 : 0.38, ease: 'easeOut' },
          }}
          aria-label="Loading portfolio"
          role="status"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050611] px-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(34,211,238,0.2) 0%, rgba(139,92,246,0.16) 55%, transparent 75%)',
            }}
          />

          <div className="relative flex w-full max-w-sm flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#22D3EE]/35 bg-[#0A1024]/80 shadow-neon-cyan"
            >
              <span className="font-display text-2xl font-bold tracking-wider nebula-text-gradient">
                AT
              </span>
            </motion.div>

            <h2 className="font-display text-2xl font-bold tracking-[0.2em] text-[#F8FAFC] sm:text-3xl">
              ARYAN TELIS
            </h2>
            <p className="tech-label mt-2 text-[11px] text-[#22D3EE]">
              SYSTEM INITIALIZING...
            </p>

            <div className="mt-7 w-full">
              <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-[#A5B4CF]">
                <span className="tech-label text-[10px]">DIGITAL NEBULA CORE</span>
                <span className="font-tech text-[#F8FAFC]">{progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A1024] ring-1 ring-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#8B5CF6] transition-all duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
