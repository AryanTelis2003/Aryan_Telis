import React from 'react';
import { ProjectBlueprintType } from '@/data/projects';

interface ProjectBlueprintProps {
  type: ProjectBlueprintType;
  accentHex: string;
  code: string;
}

export const ProjectBlueprint: React.FC<ProjectBlueprintProps> = ({
  type,
  accentHex,
  code,
}) => {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050611]/85">
      {/* Subtle schematic background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(165,180,207,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(165,180,207,0.12) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-36 w-36 rounded-full blur-[50px]"
        style={{ backgroundColor: accentHex, opacity: 0.2 }}
      />

      <span className="tech-label absolute left-3.5 top-3 z-10 rounded-md border border-white/10 bg-[#0A1024]/85 px-2 py-0.5 text-[9px] text-[#A5B4CF]">
        {code} // BLUEPRINT
      </span>

      <svg
        viewBox="0 0 360 150"
        className="relative z-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {type === 'fintech' && (
          <>
            {/* Money movement network nodes: Payouts, Collections, Escrow, Virtual Accounts */}
            <path
              d="M70 75 L155 45 L245 75 L155 108 Z"
              stroke={accentHex}
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <line x1="155" y1="45" x2="155" y2="108" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="245" y1="75" x2="305" y2="75" stroke={accentHex} strokeOpacity="0.55" strokeWidth="1.4" />
            <circle cx="70" cy="75" r="14" fill="#0A1024" stroke={accentHex} strokeWidth="1.5" />
            <circle cx="155" cy="45" r="13" fill="#0A1024" stroke="#60A5FA" strokeWidth="1.5" />
            <circle cx="155" cy="108" r="13" fill="#0A1024" stroke="#8B5CF6" strokeWidth="1.5" />
            <circle cx="245" cy="75" r="16" fill="#0A1024" stroke={accentHex} strokeWidth="1.8" />
            <rect x="292" y="61" width="38" height="28" rx="6" fill="#0A1024" stroke="#60A5FA" strokeWidth="1.3" />
            <text x="70" y="78" textAnchor="middle" fill="#F8FAFC" fontSize="7" fontFamily="Orbitron">IN</text>
            <text x="155" y="48" textAnchor="middle" fill="#F8FAFC" fontSize="6" fontFamily="Orbitron">ESC</text>
            <text x="155" y="111" textAnchor="middle" fill="#F8FAFC" fontSize="6" fontFamily="Orbitron">VA</text>
            <text x="245" y="78" textAnchor="middle" fill="#22D3EE" fontSize="6.5" fontFamily="Orbitron">CORE</text>
            <text x="311" y="78" textAnchor="middle" fill="#A5B4CF" fontSize="6" fontFamily="Orbitron">API</text>
          </>
        )}

        {type === 'construction' && (
          <>
            {/* BuildTrack resource tracking grid */}
            <rect x="44" y="44" width="84" height="72" rx="8" fill="#0A1024" stroke={accentHex} strokeOpacity="0.6" strokeWidth="1.3" />
            <rect x="142" y="34" width="84" height="82" rx="8" fill="#0A1024" stroke="#22D3EE" strokeOpacity="0.55" strokeWidth="1.3" />
            <rect x="240" y="54" width="76" height="62" rx="8" fill="#0A1024" stroke="#8B5CF6" strokeOpacity="0.55" strokeWidth="1.3" />
            <rect x="56" y="58" width="60" height="7" rx="3" fill={accentHex} fillOpacity="0.55" />
            <rect x="56" y="72" width="44" height="6" rx="3" fill="#A5B4CF" fillOpacity="0.35" />
            <rect x="56" y="85" width="52" height="6" rx="3" fill="#A5B4CF" fillOpacity="0.25" />
            <rect x="154" y="50" width="60" height="7" rx="3" fill="#22D3EE" fillOpacity="0.6" />
            <rect x="154" y="65" width="48" height="6" rx="3" fill="#60A5FA" fillOpacity="0.4" />
            <rect x="154" y="80" width="56" height="6" rx="3" fill="#8B5CF6" fillOpacity="0.35" />
            <rect x="252" y="68" width="52" height="7" rx="3" fill="#8B5CF6" fillOpacity="0.55" />
            <rect x="252" y="82" width="38" height="6" rx="3" fill="#A5B4CF" fillOpacity="0.35" />
            <text x="86" y="106" textAnchor="middle" fill="#A5B4CF" fontSize="6.5" fontFamily="Orbitron">MATERIALS</text>
            <text x="184" y="106" textAnchor="middle" fill="#F8FAFC" fontSize="6.5" fontFamily="Orbitron">LABOUR</text>
            <text x="278" y="106" textAnchor="middle" fill="#A5B4CF" fontSize="6.5" fontFamily="Orbitron">EQUIP</text>
          </>
        )}

        {type === 'executive' && (
          <>
            {/* Chief of Staff unified executive workspace */}
            <rect x="44" y="34" width="272" height="90" rx="10" fill="#0A1024" stroke={accentHex} strokeOpacity="0.5" strokeWidth="1.3" />
            <rect x="56" y="46" width="58" height="66" rx="6" fill="#050611" stroke="#60A5FA" strokeOpacity="0.4" />
            <rect x="124" y="46" width="110" height="32" rx="6" fill="#050611" stroke="#22D3EE" strokeOpacity="0.4" />
            <rect x="124" y="84" width="110" height="28" rx="6" fill="#050611" stroke="#8B5CF6" strokeOpacity="0.4" />
            <rect x="244" y="46" width="60" height="66" rx="6" fill="#050611" stroke="#A855F7" strokeOpacity="0.4" />
            <text x="85" y="82" textAnchor="middle" fill="#60A5FA" fontSize="6.5" fontFamily="Orbitron">TASKS</text>
            <text x="179" y="65" textAnchor="middle" fill="#22D3EE" fontSize="6.5" fontFamily="Orbitron">MEETINGS &amp; CAL</text>
            <text x="179" y="101" textAnchor="middle" fill="#A5B4CF" fontSize="6.5" fontFamily="Orbitron">CHAT // DOCS</text>
            <text x="274" y="82" textAnchor="middle" fill="#A855F7" fontSize="6.5" fontFamily="Orbitron">PLAN</text>
          </>
        )}

        {type === 'examination' && (
          <>
            {/* Digital Exam System pipeline */}
            <path d="M84 78 H144 M206 78 H266" stroke={accentHex} strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="34" y="54" width="56" height="48" rx="8" fill="#0A1024" stroke="#22D3EE" strokeWidth="1.4" />
            <rect x="144" y="48" width="68" height="60" rx="8" fill="#0A1024" stroke={accentHex} strokeWidth="1.6" />
            <rect x="266" y="54" width="60" height="48" rx="8" fill="#0A1024" stroke="#60A5FA" strokeWidth="1.4" />
            <text x="62" y="81" textAnchor="middle" fill="#22D3EE" fontSize="6.5" fontFamily="Orbitron">RBAC</text>
            <text x="178" y="75" textAnchor="middle" fill="#F8FAFC" fontSize="6.5" fontFamily="Orbitron">DRF</text>
            <text x="178" y="87" textAnchor="middle" fill="#A5B4CF" fontSize="6" fontFamily="Orbitron">ENGINE</text>
            <text x="296" y="81" textAnchor="middle" fill="#60A5FA" fontSize="6.5" fontFamily="Orbitron">RESULTS</text>
          </>
        )}
      </svg>
    </div>
  );
};
