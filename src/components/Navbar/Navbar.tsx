import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/profile';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.1] bg-[#050611]/80 shadow-[0_8px_32px_rgba(5,6,17,0.7)] backdrop-blur-xl'
          : 'border-b border-white/[0.04] bg-[#050611]/45 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="section-container flex h-16 items-center justify-between gap-4 sm:h-[72px]"
      >
        {/* AT Monogram Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-none"
          aria-label="Aryan Telis — Back to top"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#0A1024]/90 shadow-[0_0_18px_rgba(34,211,238,0.18)] transition-all duration-300 group-hover:border-[#22D3EE]/70 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.35)]">
            <span className="font-display text-sm font-bold tracking-wider nebula-text-gradient">
              {PROFILE.initials}
            </span>
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-semibold tracking-wider text-[#F8FAFC]">
              ARYAN TELIS
            </span>
            <span className="tech-label text-[9px] text-[#A5B4CF]">
              IT &amp; SOFTWARE ENG.
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F8FAFC]'
                      : 'text-[#A5B4CF] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#22D3EE]/30 bg-[#0A1024]/90 shadow-[0_0_16px_rgba(34,211,238,0.14)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: Resume Download + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/40 bg-gradient-to-r from-[#22D3EE]/15 via-[#60A5FA]/10 to-[#8B5CF6]/15 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#F8FAFC] shadow-[0_0_20px_rgba(34,211,238,0.14)] transition-all duration-250 hover:border-[#22D3EE]/75 hover:shadow-[0_0_26px_rgba(34,211,238,0.28)] sm:px-4 sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0A1024]/80 text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 lg:hidden"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="border-t border-white/10 bg-[#050611]/95 px-5 pb-6 pt-4 backdrop-blur-2xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all ${
                        isActive
                          ? 'border-[#22D3EE]/45 bg-[#0A1024] text-[#F8FAFC]'
                          : 'border-white/[0.07] bg-[#0A1024]/45 text-[#A5B4CF] hover:border-white/20 hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="tech-label text-[10px] text-[#22D3EE]/80">
                        {item.code}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
