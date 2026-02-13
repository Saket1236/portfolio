import React from 'react';
import { EDUCATION, ACHIEVEMENTS } from '../constants';
import SectionTitle from './SectionTitle';
import { Calendar, Award, ExternalLink, Star, Trophy } from 'lucide-react';

const Timeline: React.FC = () => {
  return (
    <section id="education" className="py-24 md:py-32 px-4 md:px-6 bg-white/[0.01] relative overflow-hidden">
      {/* Decorative blurred blob */}
      <div className="absolute top-1/2 left-0 w-64 md:w-96 h-64 md:h-96 bg-neonPurple/[0.03] blur-[100px] md:blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-16 md:gap-20 lg:gap-32">
        {/* Education */}
        <div className="w-full">
          <SectionTitle title="Academic Path" />
          <div className="space-y-6 md:space-y-8 mt-8 md:mt-12 border-l-2 border-white/5 ml-4 md:ml-4 pl-6 md:pl-10 relative">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[27px] md:-left-[51px] top-2 w-3 md:w-5 h-3 md:h-5 bg-neonBlue rounded-full border-[3px] md:border-[5px] border-dark z-10 transition-transform group-hover:scale-125 shadow-[0_0_10px_rgba(0,210,255,0.6)]" />
                <div className="glass-card p-6 md:p-8 rounded-[24px] md:rounded-[32px] group-hover:translate-x-1 md:group-hover:translate-x-2 transition-all duration-500">
                  <div className="flex items-center gap-2 md:gap-3 text-neonBlue text-[10px] md:text-xs mb-3 md:mb-4 font-mono uppercase tracking-[0.1em] md:tracking-[0.2em] font-bold">
                    <Calendar size={12} className="md:w-[14px] md:h-[14px]" />
                    {edu.period}
                  </div>
                  <h3 className="text-lg md:text-2xl font-black text-white mb-1.5 md:mb-2 leading-tight">{edu.degree}</h3>
                  <p className="text-gray-400 text-[13px] md:text-base font-light mb-3 md:mb-4">{edu.institution}</p>
                  {edu.status && (
                    <span className="inline-block text-[8px] md:text-[10px] bg-neonBlue/10 text-neonBlue px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-neonBlue/20 font-black uppercase tracking-widest">
                      {edu.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="w-full">
          <SectionTitle title="Milestones" />
          <div className="space-y-6 md:space-y-8 mt-8 md:mt-12 border-l-2 border-white/5 ml-4 md:ml-4 pl-6 md:pl-10 relative">
            {ACHIEVEMENTS.map((ach, idx) => {
              const isSIH = ach.title.toLowerCase().includes("smart india hackathon");
              
              return (
                <div key={idx} className="relative group">
                  <div className={`absolute -left-[27px] md:-left-[51px] top-2 w-3 md:w-5 h-3 md:h-5 rounded-full border-[3px] md:border-[5px] border-dark z-10 transition-transform group-hover:scale-125 ${
                    isSIH ? 'bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.8)] scale-125' : 'bg-neonPurple shadow-[0_0_10px_rgba(157,80,187,0.6)]'
                  }`} />
                  
                  <div className={`glass-card p-6 md:p-8 rounded-[24px] md:rounded-[32px] group-hover:translate-x-1 md:group-hover:translate-x-2 transition-all duration-500 relative overflow-hidden ${
                    isSIH ? 'border-yellow-400/30 bg-yellow-400/[0.02]' : ''
                  }`}>
                    {isSIH && (
                      <div className="absolute top-[-10px] right-[-10px] md:top-[-20px] md:right-[-20px] opacity-10 pointer-events-none scale-100 md:scale-150 rotate-[-15deg]">
                        <Trophy size={80} className="text-yellow-400 md:w-[120px] md:h-[120px]" />
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                      <div className={`flex items-center gap-2 md:gap-3 text-[10px] md:text-xs font-mono uppercase tracking-[0.1em] md:tracking-[0.2em] font-black ${
                        isSIH ? 'text-yellow-400' : 'text-neonPurple'
                      }`}>
                        {isSIH ? <Star size={12} className="fill-yellow-400 md:w-[14px] md:h-[14px]" /> : <Award size={12} className="md:w-[14px] md:h-[14px]" />}
                        {ach.year}
                      </div>
                      {ach.link && (
                        <a 
                          href={ach.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className={`p-1.5 md:p-2 glass-card rounded-full transition-all ${isSIH ? 'text-yellow-400 hover:bg-yellow-400 hover:text-dark' : 'text-gray-500 hover:text-white hover:bg-white/10'}`}
                        >
                          <ExternalLink size={14} className="md:w-[16px] md:h-[16px]" />
                        </a>
                      )}
                    </div>
                    
                    {isSIH && (
                      <div className="mb-3 md:mb-4">
                         <span className="bg-yellow-400 text-dark px-2.5 py-0.5 rounded text-[8px] md:text-[9px] font-black tracking-widest uppercase">National Winner</span>
                      </div>
                    )}

                    <h3 className="text-lg md:text-2xl font-black text-white mb-2 md:mb-3 leading-tight">
                      {ach.title}
                    </h3>
                    <p className="text-gray-400 text-[13px] md:text-base font-light leading-relaxed">{ach.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;