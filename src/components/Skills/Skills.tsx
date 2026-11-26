import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  SKILLS,
  SkillAccent,
  SkillCategory,
  SkillItem,
} from '@/data/skills';
import { SectionHeader } from '@/components/common/SectionHeader';
import { renderSkillIcon } from './skillIcons';

const ACCENT_STYLES: Record<
  SkillAccent,
  { borderHover: string; iconBg: string; iconText: string; badgeText: string }
> = {
  cyan: {
    borderHover: 'hover:border-[#22D3EE]/50 hover:shadow-[0_0_24px_rgba(34,211,238,0.16)]',
    iconBg: 'border-[#22D3EE]/30 bg-[#22D3EE]/10',
    iconText: 'text-[#22D3EE]',
    badgeText: 'text-[#22D3EE]',
  },
  blue: {
    borderHover: 'hover:border-[#60A5FA]/50 hover:shadow-[0_0_24px_rgba(96,165,250,0.16)]',
    iconBg: 'border-[#60A5FA]/30 bg-[#60A5FA]/10',
    iconText: 'text-[#60A5FA]',
    badgeText: 'text-[#60A5FA]',
  },
  violet: {
    borderHover: 'hover:border-[#8B5CF6]/50 hover:shadow-[0_0_24px_rgba(139,92,246,0.18)]',
    iconBg: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10',
    iconText: 'text-[#8B5CF6]',
    badgeText: 'text-[#8B5CF6]',
  },
  purple: {
    borderHover: 'hover:border-[#A855F7]/50 hover:shadow-[0_0_24px_rgba(168,85,247,0.18)]',
    iconBg: 'border-[#A855F7]/30 bg-[#A855F7]/10',
    iconText: 'text-[#A855F7]',
    badgeText: 'text-[#A855F7]',
  },
};

const SkillCard: React.FC<{ skill: SkillItem; index: number }> = ({ skill, index }) => {
  const accent = ACCENT_STYLES[skill.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
      data-interactive="true"
      className={`glass-panel group relative flex flex-col justify-between rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 ${accent.borderHover}`}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconBg} ${accent.iconText}`}
        >
          {renderSkillIcon(skill.iconKey, 'h-5 w-5')}
        </div>
        <div className="min-w-0 flex-1">
          <p className={`tech-label text-[9px] ${accent.badgeText}`}>
            {skill.category}
          </p>
          <h3 className="mt-0.5 font-sora text-[15px] font-semibold leading-snug text-[#F8FAFC]">
            {skill.name}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#A5B4CF]">
        {skill.description}
      </p>
    </motion.article>
  );
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const categoriesToRender = useMemo(() => {
    if (selectedCategory === 'All') {
      return SKILL_CATEGORIES.map((category) => ({
        category,
        items: SKILLS.filter((s) => s.category === category),
      }));
    }
    return [
      {
        category: selectedCategory,
        items: SKILLS.filter((s) => s.category === selectedCategory),
      },
    ];
  }, [selectedCategory]);

  const filterOptions: Array<'All' | SkillCategory> = ['All', ...SKILL_CATEGORIES];

  return (
    <section id="skills" aria-label="Technical Skills" className="relative py-24 sm:py-28">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="TECHNICAL MATRIX // SKILLS"
          title="Engineering stack & IT capabilities."
          subtitle="Full-stack development technologies, database systems, developer tooling, and hands-on IT support expertise."
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {filterOptions.map((option) => {
            const active = selectedCategory === option;
            return (
              <button
                key={option}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(option)}
                className={`relative rounded-xl border px-3.5 py-2 text-xs font-medium transition-all duration-200 sm:text-[13px] ${
                  active
                    ? 'border-[#22D3EE]/55 text-[#F8FAFC] shadow-[0_0_18px_rgba(34,211,238,0.16)]'
                    : 'border-white/10 bg-[#0A1024]/55 text-[#A5B4CF] hover:border-white/25 hover:text-[#F8FAFC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#22D3EE]/20 to-[#8B5CF6]/20"
                  />
                )}
                {option}
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid */}
        <div className="space-y-10">
          {categoriesToRender.map(({ category, items }) => (
            <div key={category}>
              <div className="mb-4 flex items-center gap-3">
                <span className="tech-label text-[11px] font-semibold text-[#22D3EE]">
                  {category}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#22D3EE]/30 via-[#8B5CF6]/20 to-transparent" />
                <span className="font-tech text-[10px] text-[#A5B4CF]">
                  {items.length} {items.length === 1 ? 'MODULE' : 'MODULES'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((skill, idx) => (
                  <SkillCard key={skill.id} skill={skill} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
