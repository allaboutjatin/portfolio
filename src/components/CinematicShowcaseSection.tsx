import React, { useState } from 'react';
import { 
  Film, 
  Play, 
  Layers, 
  ExternalLink
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/projectsData';
import { ProjectItem } from '../types';
import { soundFx } from '../utils/audioFx';
import { BorderGlow } from './ui/BorderGlow';
import { useMediaPlayback } from '../context/MediaPlaybackContext';

interface CinematicShowcaseSectionProps {
  onOpenProjectById?: (projectId: string) => void;
}

export const CinematicShowcaseSection: React.FC<CinematicShowcaseSectionProps> = ({
  onOpenProjectById
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS_DATA[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const { startPlayback, stopPlayback } = useMediaPlayback();

  const selectedProject = PROJECTS_DATA.find((p) => p.id === selectedProjectId) || PROJECTS_DATA[0];

  const handleSelectProject = (project: ProjectItem) => {
    soundFx.playClick();
    setSelectedProjectId(project.id);
    setIsPlaying(false);
    stopPlayback();
  };

  return (
    <section id="showreel-section" className="py-12 sm:py-24 relative z-10 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-mono-code text-slate-300 uppercase tracking-widest mb-1.5 sm:mb-2 font-semibold">
            <Film className="w-3.5 h-3.5 text-white" />
            <span>Portfolio & Visual Effects Showcase</span>
          </div>
          <h2 className="text-2xl sm:text-5xl font-display font-semibold text-white tracking-tight leading-[1.15]">
            4K <em className="font-serif-italic font-normal text-[#9a9a9a] not-italic text-[1.08em] tracking-tight">Cinematic</em> Showcase
          </h2>
        </div>

        {/* ONE UNIFIED MASTER CINEMA WORKSTATION DECK */}
        <BorderGlow
          borderRadius={24}
          glowRadius={38}
          edgeSensitivity={30}
          glowIntensity={0.95}
          backgroundColor="#090a0d"
          colors={['#38bdf8', '#818cf8', '#34d399']}
          className="w-full shadow-2xl overflow-hidden border border-white/10 font-sans"
        >
          {/* Unified Middle Area: 4K Cinema Player (Left) + Interactive Project Playlist (Right) */}
          <div className="p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
            
            {/* Left Column: 4K Cinema Viewport (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col space-y-4">
              
              {/* Screen Frame */}
              <div className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden border border-white/15 shadow-2xl group">
                {selectedProject.youtubeId && isPlaying ? (
                  <iframe
                    key={selectedProject.youtubeId}
                    src={`https://www.youtube-nocookie.com/embed/${selectedProject.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    title={`${selectedProject.title} Video Player`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div 
                    className="relative w-full h-full cursor-pointer" 
                    onClick={() => {
                      if (selectedProject.youtubeId) {
                        setIsPlaying(true);
                        startPlayback(selectedProject.title, selectedProject.categoryLabel);
                      } else if (onOpenProjectById) {
                        onOpenProjectById(selectedProject.id);
                      }
                    }}
                  >
                    <img
                      src={selectedProject.heroImage}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Center Play Icon Only (No Text Overlays on Thumbnail) */}
                    {!selectedProject.isComingSoon && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-black/55 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-2xl transform transition-all group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                          <Play className="w-5 h-5 sm:w-7 sm:h-7 fill-current translate-x-0.5" />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Title & Metadata Strip Under Player */}
              <div className="space-y-2 sm:space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-xl font-sans font-bold tracking-tight text-white">
                      {selectedProject.title}
                    </h3>
                    {selectedProject.isComingSoon && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-400 text-black font-sans text-[10px] font-bold tracking-wider">
                        COMING SOON
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-1.5 sm:space-x-2">
                    {onOpenProjectById && (
                      <button
                        type="button"
                        onClick={() => onOpenProjectById(selectedProject.id)}
                        className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] sm:text-xs font-sans font-medium flex items-center space-x-1 sm:space-x-1.5 transition-all cursor-pointer"
                      >
                        <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-400" />
                        <span>{selectedProject.id === 'project-redline' ? 'Breakdown Specs' : 'Project Details'}</span>
                      </button>
                    )}
                    {selectedProject.youtubeUrl && (
                      <a
                        href={selectedProject.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all flex items-center justify-center"
                        title="Open in YouTube"
                      >
                        <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Software Stack */}
                <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-0.5 sm:pt-1">
                  {selectedProject.softwareStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9.5px] sm:text-[11px] font-sans font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Playlist (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-2.5 font-sans">
              <div className="flex items-center justify-between px-1 mb-1">
                <span className="text-xs font-sans text-slate-300 uppercase tracking-wider font-semibold">
                  PROJECTS ({PROJECTS_DATA.length})
                </span>
              </div>

              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                {PROJECTS_DATA.map((project) => {
                  const isSelected = project.id === selectedProjectId;
                  return (
                    <div
                      key={project.id}
                      onClick={() => handleSelectProject(project)}
                      className={`group p-2.5 sm:p-3 rounded-xl border transition-all cursor-pointer flex items-center space-x-3.5 ${
                        isSelected
                          ? 'bg-white/10 border-sky-400/50 shadow-lg shadow-sky-500/10'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      {/* Thumbnail */}
                      <div className="relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden shrink-0 border border-white/15 bg-black">
                        <img
                          src={project.heroImage}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isSelected ? 'fill-white text-white' : 'text-slate-300'}`} />
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0 font-sans">
                        <div className="flex items-center gap-2 min-w-0">
                          <h4 className={`text-xs sm:text-sm font-sans font-bold tracking-tight truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                            {project.title}
                          </h4>
                          {project.isComingSoon && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-400 text-black font-sans text-[9px] font-bold tracking-wider shrink-0">
                              COMING SOON
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-sans text-slate-400 truncate mt-0.5">
                          {project.renderEngine}
                        </p>
                      </div>

                      {isSelected && (
                        <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </BorderGlow>

      </div>
    </section>
  );
};


