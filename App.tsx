import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import ProjectDetailView from './components/ProjectDetailView';
import { Project } from './types';

const App: React.FC = () => {
  const [particles, setParticles] = useState<React.ReactElement[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const particleCount = window.innerWidth < 768 ? 45 : 30;
    
    const newParticles = Array.from({ length: particleCount }).map((_, i) => {
      const size = Math.random() * 2 + 0.5;
      const left = Math.random() * 100;
      const duration = Math.random() * 25 + 15;
      const delay = Math.random() * 10;
      const translateX = (Math.random() - 0.5) * 150;

      return (
        <div 
          key={i}
          className="particle"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            top: '110vh',
            '--duration': `${duration}s`,
            '--translateX': `${translateX}px`,
            animationDelay: `${delay}s`,
          } as any}
        />
      );
    });
    setParticles(newParticles);

    if (!selectedProject) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, { threshold: 0.1 });

      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }
  }, [selectedProject]);

  const handleOpenProject = (project: Project) => {
    window.scrollTo(0, 0);
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-dark">
      {/* Liquid Glass & Tech Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="animated-grid animate-grid-move opacity-20" />
        
        {/* Orbital Background Elements (Tech HUD) */}
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] border border-white/5 rounded-full animate-orbit opacity-20 hidden md:block" />
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] border-t border-l border-neonBlue/10 rounded-full animate-orbit-reverse opacity-40 hidden md:block" />
        
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] border border-white/5 rounded-full animate-orbit opacity-10 hidden md:block" />
        
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        <div className="absolute inset-0 overflow-hidden opacity-50">
          {particles}
        </div>
        
        <div className="absolute top-[15%] left-[10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-neonBlue/10 blur-[100px] md:blur-[120px] rounded-full animate-liquid-blob" />
        <div className="absolute bottom-[10%] right-[15%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-neonPurple/10 blur-[110px] md:blur-[130px] rounded-full animate-liquid-blob" style={{ animationDirection: 'reverse' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neonBlue/[0.02] to-transparent h-24 w-full animate-scanline opacity-10" />
        
        {/* Faint Floating Data Strings */}
        <div className="absolute top-[40%] right-[5%] font-mono text-[8px] text-white/5 leading-none rotate-90 hidden lg:block">
          {Array(20).fill('0110101100101011001010').join('\n')}
        </div>
      </div>

      <div className="relative z-10">
        {!selectedProject ? (
          <>
            <Header />
            <main>
              <Hero />
              <div className="reveal"><About /></div>
              <div className="reveal"><Timeline /></div>
              <div className="reveal"><Projects onSelectProject={handleOpenProject} /></div>
              <div className="reveal"><Skills /></div>
              <div className="reveal"><Contact /></div>
            </main>
            <footer className="py-16 px-6 border-t border-white/5 bg-black/40 backdrop-blur-xl">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                <div>
                  <p className="text-gray-400 text-base font-bold tracking-tight mb-2">Saket A. Kulthe</p>
                  <p className="text-gray-500 text-sm font-mono opacity-60">&copy; {new Date().getFullYear()} • Crafted with Liquid Glass & Modern Engineering.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-6 text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                  <span className="flex items-center gap-2 group transition-all"><span className="w-1.5 h-1.5 rounded-full bg-neonBlue group-hover:shadow-[0_0_8px_#00d2ff]"></span>React v19</span>
                  <span className="flex items-center gap-2 group transition-all"><span className="w-1.5 h-1.5 rounded-full bg-neonPurple group-hover:shadow-[0_0_8px_#9d50bb]"></span>Tailwind</span>
                  <span className="flex items-center gap-2 group transition-all"><span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white group-hover:shadow-[0_0_8px_#fff]"></span>TypeScript</span>
                </div>
              </div>
            </footer>
          </>
        ) : (
          <ProjectDetailView project={selectedProject} onClose={handleCloseProject} />
        )}
      </div>
    </div>
  );
};

export default App;