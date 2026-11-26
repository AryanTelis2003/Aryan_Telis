import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '@/data/projects';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProjectBlueprint } from './ProjectBlueprint';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  enableTilt: boolean;
  onDiscussProject: (projectTitle: string) => void;
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  enableTilt: boolean;
  onOpen: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  enableTilt,
  onOpen,
}) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
    });
  };

  const resetTilt = () => {
    if (enableTilt) setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms ease-out',
      }}
      data-interactive="true"
      className="glass-panel group relative flex flex-col overflow-hidden rounded-3xl p-5 transition-colors duration-300 hover:border-[#22D3EE]/45 sm:p-6"
    >
      {/* Blueprint Diagram Header */}
      <ProjectBlueprint
        type={project.blueprint}
        accentHex={project.accentHex}
        code={project.code}
      />

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="tech-label text-[10px] font-semibold text-[#22D3EE]">
            {project.category}
          </span>
          <span className="font-tech text-[10px] text-[#A5B4CF]">{project.code}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC] transition-colors group-hover:text-[#22D3EE] sm:text-2xl">
          {project.title}
        </h3>
        <p className="font-sora text-xs font-medium text-[#A5B4CF] sm:text-sm">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#A5B4CF]">
          {project.summary}
        </p>

        {/* Key Features Preview */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.features.slice(0, 4).map((feature) => (
            <span
              key={feature}
              className="rounded-md border border-white/[0.08] bg-[#050611]/60 px-2.5 py-1 text-[11px] text-[#A5B4CF]"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Stack / Architecture Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]/90"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Card Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-all hover:border-[#22D3EE]/70 hover:bg-[#22D3EE]/20"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>Inspect System</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#050611]/70 text-[#A5B4CF] transition-colors hover:border-[#22D3EE]/45 hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#050611]/70 text-[#A5B4CF] transition-colors hover:border-[#22D3EE]/45 hover:text-[#F8FAFC]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ enableTilt, onDiscussProject }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" aria-label="Featured Projects" className="relative py-24 sm:py-28">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="SYSTEM ARCHIVE // PROJECTS"
          title="Featured software & platform engineering."
          subtitle="Production-oriented platforms spanning financial money movement, construction resource coordination, executive operations, and automated examination evaluation."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              enableTilt={enableTilt}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={(title) => {
          setSelectedProject(null);
          onDiscussProject(title);
        }}
      />
    </section>
  );
};
