import React from 'react';
import { motion } from 'framer-motion';
import { Award, BrainCircuit, Code2, ShieldCheck, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  CertificationItem,
  LEADERSHIP_ACTIVITIES,
} from '@/data/certifications';
import { SectionHeader } from '@/components/common/SectionHeader';

function renderDomainIcon(domain: CertificationItem['domain']) {
  switch (domain) {
    case 'Programming':
      return <Code2 className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />;
    case 'Cybersecurity':
      return <ShieldCheck className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case 'AI & ML':
      return <BrainCircuit className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />;
    case 'Leadership':
    default:
      return <Users className="h-5 w-5 text-[#A855F7]" aria-hidden="true" />;
  }
}

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      aria-label="Certifications and Leadership"
      className="relative py-24 sm:py-28"
    >
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="CREDENTIALS // CERTIFICATIONS"
          title="Verified certifications & technical training."
          subtitle="Continuous technical learning across Python engineering, cybersecurity, artificial intelligence, and leadership."
        />

        {/* Certification Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              className="glass-panel group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#22D3EE]/45"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#050611]/70">
                  {renderDomainIcon(cert.domain)}
                </div>
                <span className="tech-label text-[9px] text-[#A5B4CF]">
                  {cert.code}
                </span>
              </div>

              <div className="mt-4">
                <p className="tech-label text-[9px] text-[#22D3EE]">{cert.domain}</p>
                <h3 className="mt-1 font-sora text-base font-semibold text-[#F8FAFC]">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#A5B4CF]">{cert.issuer}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Leadership & Activities Subsection */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <Award className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            <h3 className="tech-label text-xs font-semibold text-[#F8FAFC]">
              LEADERSHIP &amp; ACTIVITIES
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-[#22D3EE]/35 via-[#8B5CF6]/20 to-transparent" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {LEADERSHIP_ACTIVITIES.map((activity, idx) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="glass-panel flex items-start gap-3.5 rounded-2xl p-4 transition-colors hover:border-[#8B5CF6]/45"
              >
                <span className="tech-label mt-0.5 rounded-md border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2 py-1 text-[9px] text-[#A855F7]">
                  {activity.code}
                </span>
                <div>
                  <h4 className="font-sora text-sm font-semibold text-[#F8FAFC] sm:text-[15px]">
                    {activity.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#A5B4CF]">{activity.context}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
