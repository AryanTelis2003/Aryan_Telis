import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={isCentered ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-12 max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
        <span className="tech-label text-[11px] font-semibold text-[#22D3EE]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-[#A5B4CF] sm:text-[1.05rem]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
