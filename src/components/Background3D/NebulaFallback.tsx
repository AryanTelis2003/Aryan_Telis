import React from 'react';

export const NebulaFallback: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050611]"
    >
      {/* Atmospheric cosmic gradients */}
      <div
        className="fallback-nebula-glow absolute -top-32 right-[-10%] h-[580px] w-[580px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.22) 0%, rgba(139,92,246,0.16) 45%, rgba(5,6,17,0) 75%)',
        }}
      />
      <div
        className="fallback-nebula-glow absolute bottom-[-140px] left-[-10%] h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.20) 0%, rgba(96,165,250,0.14) 50%, rgba(5,6,17,0) 78%)',
          animationDelay: '2.5s',
        }}
      />
      {/* Subtle architectural perspective grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="cosmicGrid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="rgba(34, 211, 238, 0.35)"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cosmicGrid)" />
      </svg>
    </div>
  );
};
