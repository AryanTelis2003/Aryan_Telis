import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, Cpu, MapPin } from 'lucide-react';
import { EXPERIENCES } from '@/data/experience';
import { SectionHeader } from '@/components/common/SectionHeader';

interface ExperienceProps {
  reducedMotion: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ reducedMotion }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.35'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section id="experience" aria-label="Professional Experience" className="relative py-24 sm:py-28">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="TIMELINE // EXPERIENCE"
          title="Software engineering & IT operations trajectory."
          subtitle="Hands-on experience across full-stack application development, API integration, and real-world technical support."
        />

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Background vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-white/10 sm:left-4"
          />

          {/* Animated glowing vertical spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : lineScaleY, originY: 0 }}
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-[#22D3EE] via-[#60A5FA] to-[#8B5CF6] shadow-[0_0_12px_rgba(34,211,238,0.55)] sm:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => {
              const isIT = exp.track === 'IT Support & Operations';
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Milestone Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#050611] sm:-left-[32px] ${
                      isIT
                        ? 'border-[#A855F7] shadow-[0_0_14px_rgba(168,85,247,0.7)]'
                        : 'border-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.7)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isIT ? 'bg-[#A855F7]' : 'bg-[#22D3EE]'
                      }`}
                    />
                  </span>

                  <div className="glass-panel rounded-3xl p-6 transition-all duration-300 hover:border-[#22D3EE]/35 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span
                          className={`tech-label inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] ${
                            isIT
                              ? 'border-[#A855F7]/35 bg-[#A855F7]/10 text-[#A855F7]'
                              : 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE]'
                          }`}
                        >
                          {isIT ? (
                            <Cpu className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Briefcase className="h-3 w-3" aria-hidden="true" />
                          )}
                          {exp.track}
                        </span>

                        <h3 className="mt-3 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                          {exp.role}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#60A5FA]">
                          <span>{exp.organization}</span>
                          {exp.location && (
                            <span className="inline-flex items-center gap-1 text-xs text-[#A5B4CF]">
                              <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                              {exp.location}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#050611]/70 px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC]">
                        <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span className="font-tech tracking-wider">{exp.period}</span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-[#A5B4CF]">
                      {exp.responsibilities.map((item, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isIT ? 'bg-[#A855F7]' : 'bg-[#22D3EE]'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-[#0A1024]/80 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
