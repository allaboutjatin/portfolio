import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { ProjectItem } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';
import { soundFx } from '../utils/audioFx';
import { BorderGlow } from './ui/BorderGlow';

interface ProjectsGridProps {
  onSelectProject: (project: ProjectItem) => void;
}

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({ onSelectProject }) => {
  return (
    <section id="projects-section" className="py-12 sm:py-24 relative z-10 bg-black text-white border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Motion Reveal */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={headerVariants}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6"
        >
          <div>
            <h2 className="text-2xl sm:text-5xl font-display font-semibold text-white tracking-tight leading-[1.15]">
              Featured <em className="font-serif-italic font-normal text-[#9a9a9a] not-italic text-[1.08em] tracking-tight">3D & VFX</em> Projects
            </h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-mono-code text-[11px] sm:text-xs text-slate-300 bg-white/5 border border-white/15 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl w-fit"
          >
            <span className="text-white font-bold">{PROJECTS_DATA.length}</span> PROJECTS AVAILABLE
          </motion.div>
        </motion.div>

        {/* Projects Bento Grid with Staggered Motion Reveal */}
        <motion.div 
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8"
        >
          {PROJECTS_DATA.map((project) => {
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="h-full flex"
              >
                <BorderGlow
                  id={`project-card-${project.id}`}
                  borderRadius={20}
                  glowRadius={30}
                  edgeSensitivity={28}
                  glowIntensity={1.0}
                  backgroundColor="#0b0b0e"
                  colors={['#38bdf8', '#c084fc', '#34d399']}
                  onMouseEnter={() => soundFx.playHover()}
                  onClick={() => {
                    soundFx.playClick();
                    onSelectProject(project);
                  }}
                  className="group cursor-pointer hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 w-full"
                >
                  <div className="flex flex-col justify-between h-full">
                    {/* Clean Visual Preview Frame (No Text Overlays on Thumbnail) */}
                    <div className="relative h-48 sm:h-72 w-full overflow-hidden bg-black rounded-t-[19px]">
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* Card Information */}
                    <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <h3 className="text-lg sm:text-xl font-sans font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors">
                              {project.title}
                            </h3>
                            {project.isComingSoon && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-400 text-[10px] font-mono-code text-black font-extrabold tracking-wider shrink-0">
                                COMING SOON
                              </span>
                            )}
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                        </div>
                      </div>

                      {/* Factual Software Stack & Year */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
                        {project.softwareStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono-code text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.softwareStack.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono-code text-slate-400">
                            +{project.softwareStack.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </BorderGlow>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
