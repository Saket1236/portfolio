import React from 'react';
import { ExternalLink, Code, Smartphone, Play, Zap } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onPlayVideo?: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onPlayVideo }) => {
  return (
    <div className="glass-card rounded-[24px] md:rounded-[40px] overflow-hidden group transition-all duration-700 hover:translate-y-[-12px] flex flex-col h-full relative border-white/5">
      {/* Dynamic Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-neonBlue/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      <div className="relative aspect-[4/3] sm:aspect-video overflow-hidden m-2 rounded-[20px] md:rounded-[32px] bg-dark-lighter">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105 brightness-[0.7] group-hover:brightness-90 grayscale-[0.3] group-hover:grayscale-0"
        />
        
        {/* Project Tag */}
        <div className="absolute top-3 left-3 md:top-5 md:left-5">
          <div className="bg-black/80 backdrop-blur-xl text-[8px] md:text-[10px] px-3 py-1.5 rounded-full text-white border border-white/10 flex items-center gap-2 font-black uppercase tracking-[0.15em] shadow-2xl">
            {project.type === 'Mobile' ? <Smartphone size={10} className="text-neonBlue" /> : <Code size={10} className="text-neonPurple" />}
            {project.type}
          </div>
        </div>
      </div>
      
      <div className="p-5 sm:p-6 md:p-10 flex flex-col flex-grow relative z-10">
        <div className="flex items-start justify-between mb-4 gap-4">
          <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white tracking-tighter group-hover:text-neonBlue transition-colors duration-500 line-clamp-1 flex-1">
            {project.title}
          </h3>
          <div className="flex gap-2 shrink-0">
            {/* Conditional Video Button for Mobile Apps */}
            {project.type === 'Mobile' && (
              <button 
                onClick={onPlayVideo}
                className="p-2 glass-card rounded-xl text-neonBlue hover:bg-neonBlue hover:text-dark transition-all border border-neonBlue/20"
                title="Watch Demo"
              >
                <Play size={16} className="md:w-5 md:h-5 fill-current" />
              </button>
            )}
            {project.link && (
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 glass-card rounded-xl text-gray-500 hover:text-white hover:bg-white/10 transition-all border border-white/5"
                title="View Code"
              >
                <ExternalLink size={16} className="md:w-5 md:h-5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed mb-8 flex-grow font-light line-clamp-3 opacity-70 group-hover:opacity-100 transition-opacity">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
          {project.tech.slice(0, 3).map((t, idx) => (
            <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-[9px] md:text-[11px] font-mono text-gray-500 group-hover:text-gray-300 transition-colors uppercase tracking-wider">
              <Zap size={10} className="text-neonPurple opacity-40" />
              {t}
            </div>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[10px] font-mono px-2 py-1 text-gray-600">+{project.tech.length - 3}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;