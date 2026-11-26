import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION } from '@/data/education';
import { SectionHeader } from '@/components/common/SectionHeader';

export const Education: React.FC = () => {
  return (
    <section id="education" aria-label="Education" className="relative py-24 sm:py-28">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="ACADEMIC FOUNDATION // EDUCATION"
          title="Computer Applications & academic excellence."
          subtitle="Formal foundation in computer science, software systems, and full-stack engineering."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-panel group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-[#22D3EE]/45 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#22D3EE]/10 blur-[45px] transition-opacity group-hover:bg-[#8B5CF6]/20"
              />

              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE] transition-transform duration-300 group-hover:scale-105">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1.5">
                  <Award className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span className="font-tech text-xs font-semibold text-[#F8FAFC]">
                    {edu.metricLabel}: {edu.metricValue}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <span className="tech-label text-[10px] text-[#22D3EE]">
                  DEGREE // {edu.shortCode}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 font-sora text-sm font-medium text-[#A5B4CF]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <p className="tech-label mb-2.5 text-[9px] text-[#A5B4CF]">
                  CORE FOCUS AREAS
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-white/10 bg-[#050611]/60 px-2.5 py-1 text-xs text-[#A5B4CF]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
