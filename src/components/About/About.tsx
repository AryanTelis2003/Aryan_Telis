import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layers, MapPin, ShieldCheck } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { SectionHeader } from '@/components/common/SectionHeader';

export const About: React.FC = () => {
  return (
    <section id="about" aria-label="About Me" className="relative py-24 sm:py-28">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="ABOUT ME // PROFILE"
          title={PROFILE.aboutHeading}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          {/* Subtle top specular neon border highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE]/60 to-transparent"
          />

          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left Futuristic AT Emblem + Verified Telemetry */}
            <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
              <div className="relative flex h-44 w-44 items-center justify-center">
                {/* Rotating concentric orbital rings */}
                <svg
                  viewBox="0 0 180 180"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="atEmblemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="50%" stopColor="#60A5FA" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="90"
                    cy="90"
                    r="82"
                    fill="none"
                    stroke="url(#atEmblemGrad)"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                    opacity="0.5"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="68"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="1"
                    strokeOpacity="0.25"
                  />
                  <polygon
                    points="90,18 152,54 152,126 90,162 28,126 28,54"
                    fill="rgba(10, 16, 36, 0.8)"
                    stroke="url(#atEmblemGrad)"
                    strokeWidth="1.6"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center">
                  <span className="font-display text-4xl font-bold tracking-widest nebula-text-gradient">
                    {PROFILE.initials}
                  </span>
                  <span className="tech-label mt-1 text-[9px] text-[#A5B4CF]">
                    SYS-PROFILE
                  </span>
                </div>
              </div>

              <div className="mt-6 w-full space-y-3 border-t border-white/10 pt-5 text-left text-sm">
                <div className="flex items-start gap-2.5 text-[#A5B4CF]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#A5B4CF]">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <span>Full-Stack Engineering &amp; IT Operations</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#A5B4CF]">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Languages: {PROFILE.languages.join(', ')}</span>
                </div>
              </div>
            </div>

            {/* Right Narrative & Focus Matrix */}
            <div className="lg:col-span-8">
              <div className="space-y-4 text-[0.98rem] leading-relaxed text-[#A5B4CF] sm:text-base">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? 'text-[#F8FAFC]/95' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Dual-Domain Pillars */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#22D3EE]/20 bg-[#050611]/55 p-4">
                  <p className="tech-label text-[10px] text-[#22D3EE]">
                    SOFTWARE ENGINEERING
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A5B4CF]">
                    Full-stack web applications, Python &amp; JavaScript systems, REST API
                    development, authentication, and database management.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#050611]/55 p-4">
                  <p className="tech-label text-[10px] text-[#A855F7]">
                    IT SUPPORT &amp; OPERATIONS
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A5B4CF]">
                    Hardware &amp; software troubleshooting, printer &amp; peripheral support,
                    driver installation, and reliable system maintenance.
                  </p>
                </div>
              </div>

              {/* Target Roles / Career Interests */}
              <div className="mt-7">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#F8FAFC]">
                  <ShieldCheck className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span className="tech-label text-[10px] text-[#A5B4CF]">
                    TARGET ENGINEERING &amp; IT DOMAINS
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.careerInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-white/10 bg-[#0A1024]/75 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]/90 transition-colors hover:border-[#22D3EE]/40"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
