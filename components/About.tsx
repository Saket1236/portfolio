import React from 'react';
import SectionTitle from './SectionTitle';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
      <SectionTitle title="About My Craft" />
      <div className="flex flex-col lg:grid lg:grid-cols-5 gap-16 lg:gap-24 items-center">
        
        <div className="lg:col-span-2 relative group w-full max-w-[340px] lg:max-w-none mx-auto">
          {/* Liquid Decorative Elements */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-neonBlue/20 to-neonPurple/20 rounded-[40px] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500"></div>
          
          <div className="relative glass-card rounded-[40px] p-3 aspect-[4/5] overflow-hidden group-hover:rotate-1 transition-transform duration-500 shadow-2xl">
            <img 
              src={PERSONAL_INFO.image} 
              alt={PERSONAL_INFO.name} 
              className="w-full h-full object-cover rounded-[32px] grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
            />
            
            {/* HUD element on image */}
            <div className="absolute bottom-8 left-8 right-8 glass-card p-4 rounded-2xl backdrop-blur-2xl bg-black/40 border-white/10">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-mono text-neonBlue uppercase tracking-widest">Dev.Profile</span>
                <span className="text-[10px] font-mono text-white/40">v2.5</span>
              </div>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-neonBlue animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-8 text-center lg:text-left">
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              Merging <span className="text-neonBlue">Aesthetics</span> with <span className="text-neonPurple italic">Scalable Architecture</span>.
            </h3>
            <p className="text-gray-300 leading-relaxed text-lg font-light">
              I am a digital architect based in <span className="text-white font-medium underline decoration-neonBlue/40 underline-offset-4">Nashik, India</span>. 
              My expertise lies in transforming complex requirements into high-performance digital experiences that feel as good as they look.
            </p>
            <p className="text-gray-400 leading-relaxed font-light">
              {PERSONAL_INFO.about}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4 max-w-sm mx-auto lg:mx-0">
            <div className="glass-card p-4 rounded-2xl border-l-4 border-l-neonBlue">
              <p className="text-gray-500 text-[10px] font-mono uppercase mb-1 tracking-widest">Specialization</p>
              <p className="text-white font-bold text-sm">Full-Stack Mobile</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border-l-4 border-l-neonPurple">
              <p className="text-gray-500 text-[10px] font-mono uppercase mb-1 tracking-widest">Passion</p>
              <p className="text-white font-bold text-sm">AI Integration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;