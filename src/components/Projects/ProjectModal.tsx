import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, MessageSquare, X } from 'lucide-react';
import { ProjectItem } from '@/data/projects';
import { PROFILE } from '@/data/profile';
import { ProjectBlueprint } from './ProjectBlueprint';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscussProject: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onDiscussProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050611]/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-elevated relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#050611]/80 text-[#A5B4CF] transition-colors hover:border-[#22D3EE]/50 hover:text-[#F8FAFC]"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <ProjectBlueprint
              type={project.blueprint}
              accentHex={project.accentHex}
              code={project.code}
            />

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="tech-label rounded-md border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-1 text-[10px] text-[#22D3EE]">
                  {project.category}
                </span>
                <span className="tech-label text-[10px] text-[#A5B4CF]">
                  {project.subtitle}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A5B4CF] sm:text-base">
                {project.detailedDescription}
              </p>

              {/* Key Highlights */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#050611]/60 p-4 sm:p-5">
                <p className="tech-label mb-3 text-[10px] text-[#22D3EE]">
                  ARCHITECTURAL HIGHLIGHTS
                </p>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F8FAFC]/90"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accentHex }}
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Features */}
              <div className="mt-6">
                <p className="tech-label mb-3 text-[10px] text-[#A5B4CF]">
                  KEY SYSTEM FEATURES
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#0A1024]/55 px-3.5 py-2.5 text-sm text-[#A5B4CF]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack / Capabilities */}
              <div className="mt-6">
                <p className="tech-label mb-2.5 text-[10px] text-[#A5B4CF]">
                  {project.stackLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 text-xs font-medium text-[#F8FAFC]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions — Only render repo/demo buttons when actual verified URLs exist */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#60A5FA] px-4 py-2.5 text-xs font-semibold text-[#050611] transition-transform hover:scale-[1.02]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A1024] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50"
                  >
                    <Github className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>Repository</span>
                  </a>
                ) : (
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A1024] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50"
                  >
                    <Github className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A5B4CF]" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onDiscussProject(project.title)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-2.5 text-xs font-semibold text-[#22D3EE] transition-colors hover:bg-[#22D3EE]/20"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Discuss Architecture</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
