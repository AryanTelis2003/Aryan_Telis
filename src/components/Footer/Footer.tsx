import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/data/profile';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050611]/85 backdrop-blur-xl">
      <div className="section-container flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-bold tracking-wider text-[#F8FAFC]">
              ARYAN TELIS
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
              <span className="tech-label text-[9px] text-[#22D3EE]">SYSTEM ONLINE</span>
            </span>
          </div>
          <p className="mt-1 text-xs text-[#A5B4CF]">
            IT &amp; SOFTWARE ENGINEER · &copy; {currentYear} {PROFILE.name}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A1024]/80 text-[#A5B4CF] transition-colors hover:border-[#22D3EE]/50 hover:text-[#F8FAFC]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A1024]/80 text-[#A5B4CF] transition-colors hover:border-[#60A5FA]/50 hover:text-[#F8FAFC]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A1024]/80 text-[#A5B4CF] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC]"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0A1024] px-3 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
