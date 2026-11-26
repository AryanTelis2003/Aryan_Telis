import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/profile';

interface HeroProps {
  activeSection: string;
  reducedMotion: boolean;
}

export const Hero: React.FC<HeroProps> = ({ activeSection, reducedMotion }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-screen items-center pt-20 pb-16 sm:pt-24"
    >
      <div className="section-container relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Identity & Action Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative rounded-3xl bg-[#050611]/50 p-4 backdrop-blur-[4px] sm:p-5 lg:col-span-7 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            {/* Technical telemetry badge */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#22D3EE]/30 bg-[#0A1024]/75 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22D3EE] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22D3EE]" />
              </span>
              <span className="tech-label text-[10px] font-semibold text-[#22D3EE] sm:text-[11px]">
                {PROFILE.heroBadge}
              </span>
            </div>

            {/* Primary Heading */}
            <h1 className="font-display tracking-tight">
              <span className="block text-xl font-medium text-[#A5B4CF] sm:text-2xl">
                Hi, I&apos;m
              </span>
              <span className="mt-1 block text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
                <span className="nebula-text-gradient">ARYAN TELIS</span>
              </span>
            </h1>

            {/* Professional Title & Smooth Rotating Role */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="font-sora text-base font-semibold tracking-wider text-[#F8FAFC] sm:text-lg">
                IT &amp; SOFTWARE ENGINEER
              </p>
              <span className="hidden text-[#8B5CF6] sm:inline" aria-hidden="true">
                //
              </span>
              <div className="relative min-h-[28px] min-w-[215px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.rotatingRoles[roleIndex]}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="inline-block font-sora text-base font-medium text-[#22D3EE] sm:text-lg"
                  >
                    {PROFILE.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Supporting Narrative */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A5B4CF] sm:text-[1.08rem]">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#050611] shadow-[0_0_28px_rgba(34,211,238,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(34,211,238,0.45)]"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#0A1024]/75 px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F8FAFC] backdrop-blur-md transition-all duration-250 hover:border-[#22D3EE]/55 hover:bg-[#0A1024] hover:shadow-[0_0_22px_rgba(34,211,238,0.18)]"
              >
                <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>

            {/* Social / Direct Channels */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aryan Telis on GitHub"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A1024]/60 px-3.5 py-2 text-xs font-medium text-[#A5B4CF] backdrop-blur-md transition-all hover:border-[#22D3EE]/45 hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aryan Telis on LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A1024]/60 px-3.5 py-2 text-xs font-medium text-[#A5B4CF] backdrop-blur-md transition-all hover:border-[#60A5FA]/45 hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label={`Email Aryan Telis at ${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A1024]/60 px-3.5 py-2 text-xs font-medium text-[#A5B4CF] backdrop-blur-md transition-all hover:border-[#8B5CF6]/45 hover:text-[#F8FAFC]"
              >
                <Mail className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Open Stage framing the 3D Digital Energy Core */}
          <div className="pointer-events-none hidden lg:col-span-5 lg:flex lg:min-h-[520px] lg:flex-col lg:items-end lg:justify-between lg:py-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="rounded-xl border border-white/[0.08] bg-[#0A1024]/55 px-3.5 py-2 text-right backdrop-blur-md"
            >
              <p className="tech-label text-[9px] text-[#22D3EE]">NEBULA CORE // ACTIVE</p>
              <p className="mt-0.5 text-[11px] text-[#A5B4CF]">
                Full Stack &amp; IT Systems Architecture
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="rounded-xl border border-white/[0.08] bg-[#0A1024]/55 px-3.5 py-2 text-right backdrop-blur-md"
            >
              <p className="tech-label text-[9px] text-[#A5B4CF]">LOC // KARNATAKA, IN</p>
              <p className="mt-0.5 text-[11px] text-[#F8FAFC]/85">
                Move cursor or scroll to explore
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Vertical Section Indicator (Desktop Right Edge) */}
      <aside
        aria-label="Section progress indicator"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`tech-label text-[9px] transition-all duration-200 ${
                  active
                    ? 'translate-x-0 text-[#22D3EE] opacity-100'
                    : 'translate-x-1 text-[#A5B4CF] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-250 ${
                  active
                    ? 'h-5 w-1.5 bg-gradient-to-b from-[#22D3EE] to-[#8B5CF6] shadow-[0_0_10px_#22D3EE]'
                    : 'h-1.5 w-1.5 bg-[#A5B4CF]/35 group-hover:bg-[#22D3EE]/70'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Scroll Down Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll down to About section"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#A5B4CF] transition-colors hover:text-[#22D3EE]"
      >
        <span className="tech-label text-[9px] tracking-[0.2em]">SCROLL</span>
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#0A1024]/60 group-hover:border-[#22D3EE]/45"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.span>
      </button>
    </section>
  );
};
