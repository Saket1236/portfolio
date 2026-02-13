import React, { useState } from 'react';
import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../constants';
import { Project } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<'All' | 'Mobile' | 'Web'>('All');

  const filteredProjects = PROJECTS.filter(p => filter === 'All' || p.type === filter);

  return (
    <section id="projects" className="py-24 px-4 md:px-6 max-w-7xl mx-auto">
      <SectionTitle title="Selected Projects" subtitle="A showcase of intelligent mobile applications and advanced web architectures." />
      
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 md:mb-16">
        {['All', 'Mobile', 'Web'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-5 py-2 rounded-full text-[10px] sm:text-xs font-black tracking-widest uppercase transition-all duration-500 border ${
              filter === f 
              ? 'bg-neonBlue text-dark border-neonBlue shadow-[0_0_20px_rgba(0,210,255,0.4)]' 
              : 'glass-card border-white/10 text-gray-500 hover:text-white hover:border-white/20'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {filteredProjects.map((p) => (
          <ProjectCard key={p.id} project={p} onPlayVideo={() => onSelectProject(p)} />
        ))}
      </div>
    </section>
  );
};

export default Projects;