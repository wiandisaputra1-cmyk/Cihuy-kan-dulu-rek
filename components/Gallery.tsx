import React, { useState } from 'react';
import { Project, ThemeMode } from '../types';
import { PROJECTS_2024, PROJECTS_2025 } from '../constants';

interface GalleryProps {
  onTriggerGlitch: () => void;
  theme: ThemeMode;
}

const ProjectCard: React.FC<{ project: Project; onClick: (p: Project) => void; theme: ThemeMode }> = ({ project, onClick, theme }) => {
  const isClean = theme === 'clean';
  const isFolklore = theme === 'folklore';
  
  let hoverOverlay = 'bg-black/60';
  if (isClean) hoverOverlay = 'bg-clean-bg/90';
  if (isFolklore) hoverOverlay = 'bg-folklore-bg/90';

  let titleColor = 'text-white';
  if (isClean) titleColor = 'text-clean-text';
  if (isFolklore) titleColor = 'text-folklore-text';

  let subTitleColor = 'text-gray-300';
  if (isClean) subTitleColor = 'text-clean-text';
  if (isFolklore) subTitleColor = 'text-folklore-text';

  const displayFont = isFolklore ? 'font-folklore italic' : 'font-display';

  return (
    <div 
      className={`group relative aspect-[3/4] cursor-pointer overflow-hidden border ${isFolklore ? 'border-folklore-text/10 hover:border-folklore-text' : 'border-white/10 hover:border-white'} transition-colors duration-300 reveal`}
      onClick={() => onClick(project)}
    >
      <img 
        src={project.image} 
        alt={project.title} 
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
      />
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4 ${hoverOverlay}`}>
        <h3 className={`${displayFont} text-2xl font-bold uppercase mb-2 ${titleColor}`}>{project.title}</h3>
        <p className={`font-sans text-xs tracking-wider ${subTitleColor}`}>VIEW PROJECT</p>
      </div>
    </div>
  );
};

const Gallery: React.FC<GalleryProps> = ({ onTriggerGlitch, theme }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [clicks2025, setClicks2025] = useState(0);

  const handle2025Click = () => {
    const newCount = clicks2025 + 1;
    setClicks2025(newCount);
    if (newCount === 17) {
      onTriggerGlitch();
    }
  };

  const isClean = theme === 'clean';
  const isFolklore = theme === 'folklore';

  let textColor = 'text-white';
  if (isClean) textColor = 'text-clean-text';
  if (isFolklore) textColor = 'text-folklore-text';

  let borderColor = 'border-white';
  if (isClean) borderColor = 'border-clean-text';
  if (isFolklore) borderColor = 'border-folklore-text';

  let modalBg = 'bg-black';
  if (isClean) modalBg = 'bg-clean-bg';
  if (isFolklore) modalBg = 'bg-folklore-bg';

  const displayFont = isFolklore ? 'font-folklore italic' : 'font-display';

  return (
    <section className={`min-h-screen p-4 md:p-8 ${borderColor} border-b`}>
      {/* 2024 Section */}
      <div className="mb-20">
        <h2 className={`text-4xl md:text-[6rem] ${displayFont} font-bold mb-8 md:mb-16 border-b ${borderColor} leading-[0.8] ${textColor} reveal`}>
          2024
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS_2024.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={setSelectedProject} theme={theme} />
          ))}
        </div>
      </div>

      {/* 2025 Section */}
      <div className="mb-10">
        <div className="flex items-baseline justify-between border-b border-white/20 mb-8 md:mb-16 reveal">
          <h2 
            className={`text-4xl md:text-[6rem] ${displayFont} font-bold leading-[0.8] select-none cursor-crosshair active:scale-95 transition-transform ${textColor}`}
            onClick={handle2025Click}
          >
            2025
          </h2>
          <span className="font-mono text-xs opacity-50">Experimental</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS_2025.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={setSelectedProject} theme={theme} />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          ></div>
          <div className={`relative w-full max-w-4xl ${modalBg} border ${borderColor} p-6 md:p-12 shadow-2xl reveal active`}>
            <button 
              onClick={() => setSelectedProject(null)}
              className={`absolute top-4 right-4 text-xl font-bold hover:rotate-90 transition-transform ${textColor}`}
            >
              ✕
            </button>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className={textColor}>
                <h3 className={`text-4xl md:text-5xl ${displayFont} font-bold uppercase mb-4`}>{selectedProject.title}</h3>
                <div className={`h-1 w-20 mb-6 ${theme === 'default' ? 'bg-white' : theme === 'clean' ? 'bg-clean-text' : 'bg-folklore-text'}`}></div>
                <p className={`${isFolklore ? 'font-folklore' : 'font-sans'} text-lg leading-relaxed mb-6`}>{selectedProject.description}</p>
                <div className="font-mono text-sm opacity-60">
                  ID: #{selectedProject.id.toString().padStart(3, '0')} / YR: {selectedProject.year}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;