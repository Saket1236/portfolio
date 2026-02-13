import React from 'react';
import SectionTitle from './SectionTitle';
import { SKILLS } from '../constants';
import { Terminal, Layout, Database, Wrench } from 'lucide-react';

const Skills: React.FC = () => {
  const getIcon = (title: string, isMobile: boolean) => {
    const size = isMobile ? 18 : 24;
    switch (title) {
      case 'Frontend': return <Layout size={size} className="text-neonBlue" />;
      case 'Backend': return <Terminal size={size} className="text-neonPurple" />;
      case 'Databases': return <Database size={size} className="text-yellow-400" />;
      default: return <Wrench size={size} className="text-emerald-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 md:py-32 px-4 md:px-6 max-w-7xl mx-auto">
      <SectionTitle title="The Arsenal" subtitle="A curated collection of technologies I use to build high-end digital products." />
      
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {SKILLS.map((cat, idx) => (
          <div key={idx} className="glass-card p-4 sm:p-6 md:p-8 rounded-[20px] md:rounded-[32px] group transition-all duration-500 hover:shadow-2xl">
            <div className="flex flex-col items-center text-center gap-2 md:gap-4 mb-4 md:mb-8">
              <div className="p-2 md:p-4 rounded-xl md:rounded-2xl bg-white/[0.03] border border-white/5 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                {/* Check width to simulate simple mobile responsive icon sizing */}
                <span className="md:hidden">{getIcon(cat.title, true)}</span>
                <span className="hidden md:inline">{getIcon(cat.title, false)}</span>
              </div>
              <h3 className="text-xs sm:text-base md:text-xl font-bold text-white tracking-tight uppercase tracking-[0.05em] md:tracking-[0.1em]">{cat.title}</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-1.5 md:gap-2">
              {cat.skills && cat.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className="px-2 py-1 md:px-4 md:py-2 bg-white/[0.02] border border-white/5 rounded-lg md:rounded-xl text-[9px] md:text-xs text-gray-400 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all cursor-default font-mono"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* Soft Skills with a liquid glass banner */}
      <div className="mt-16 md:mt-24 p-1 rounded-[24px] md:rounded-[40px] bg-gradient-to-r from-neonBlue/20 via-neonPurple/20 to-neonBlue/20">
        <div className="glass-card py-8 md:py-12 px-4 md:px-8 rounded-[23px] md:rounded-[39px] text-center backdrop-blur-3xl">
          <h3 className="text-[8px] md:text-[10px] font-mono font-black mb-6 md:mb-10 text-gray-500 uppercase tracking-[0.2em] md:tracking-[0.4em]">Core Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-8">
            {["Logical Thinking", "Problem Solving", "Adaptability", "Continuous Learner", "Agile Methodology"].map((s, i) => (
              <div key={i} className="flex items-center gap-2 md:gap-3">
                <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-neonBlue shadow-[0_0_8px_#00d2ff]"></span>
                <span className="text-[10px] md:text-lg font-bold text-white/80 hover:text-white transition-colors cursor-default">
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;