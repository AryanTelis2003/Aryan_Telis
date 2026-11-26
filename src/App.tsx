import React, { Suspense, lazy, useCallback, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { useViewportPerformance } from '@/hooks/useViewportPerformance';
import { NebulaFallback } from '@/components/Background3D/NebulaFallback';
import { CustomCursor } from '@/components/CustomCursor/CustomCursor';
import { Loader } from '@/components/Loader/Loader';
import { Navbar } from '@/components/Navbar/Navbar';
import { Hero } from '@/components/Hero/Hero';
import { About } from '@/components/About/About';
import { Skills } from '@/components/Skills/Skills';
import { Projects } from '@/components/Projects/Projects';
import { Experience } from '@/components/Experience/Experience';
import { Education } from '@/components/Education/Education';
import { Certifications } from '@/components/Certifications/Certifications';
import { Contact } from '@/components/Contact/Contact';
import { Footer } from '@/components/Footer/Footer';

const Background3D = lazy(() =>
  import('@/components/Background3D/Background3D').then((m) => ({
    default: m.Background3D,
  }))
);

export const App: React.FC = () => {
  const [loaderDone, setLoaderDone] = useState(false);
  const [contactSubjectPrefill, setContactSubjectPrefill] = useState<string | undefined>(
    undefined
  );

  const reducedMotion = useReducedMotionPreference();
  const { isMobile, isFinePointer, webglSupported } = useViewportPerformance();

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleDiscussProject = useCallback((projectTitle: string) => {
    setContactSubjectPrefill(`Inquiry regarding ${projectTitle}`);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050611] text-[#F8FAFC]">
        {!loaderDone && (
          <Loader onComplete={handleLoaderComplete} reducedMotion={reducedMotion} />
        )}

        <Suspense fallback={<NebulaFallback />}>
          <Background3D
            isMobile={isMobile}
            webglSupported={webglSupported}
            reducedMotion={reducedMotion}
          />
        </Suspense>

        <CustomCursor enabled={isFinePointer && !isMobile && !reducedMotion} />

        {/* Skip to content link for keyboard/screen-reader accessibility */}
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#22D3EE] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050611]"
        >
          Skip to content
        </a>

        <Navbar activeSection={activeSection} />

        <main className="relative z-10">
          <Hero activeSection={activeSection} reducedMotion={reducedMotion} />
          <About />
          <Skills />
          <Projects
            enableTilt={isFinePointer && !isMobile && !reducedMotion}
            onDiscussProject={handleDiscussProject}
          />
          <Experience reducedMotion={reducedMotion} />
          <Education />
          <Certifications />
          <Contact prefillSubject={contactSubjectPrefill} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
