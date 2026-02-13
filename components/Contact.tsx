
import React from 'react';
import SectionTitle from './SectionTitle';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
      <SectionTitle title="Direct Contact" subtitle="Available for high-impact projects, collaborations, and engineering consultation." />
      
      <div className="max-w-4xl mx-auto mt-12">
        <div className="grid md:grid-cols-5 gap-8">
          
          <div className="md:col-span-3 space-y-6">
            <div className="glass-card p-8 md:p-10 rounded-[40px] relative overflow-hidden group">
              {/* Liquid Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-neonBlue/10 blur-3xl rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-neonPurple/10 blur-3xl rounded-full"></div>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-6 group/item">
                  <div className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center text-neonBlue group-hover/item:bg-neonBlue group-hover/item:text-dark transition-all duration-500 shadow-xl">
                    <Mail size={28} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.3em] mb-1">Email Terminal</p>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-lg md:text-xl font-bold text-white hover:text-neonBlue transition-colors block truncate">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group/item">
                  <div className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center text-emerald-400 group-hover/item:bg-emerald-400 group-hover/item:text-dark transition-all duration-500 shadow-xl">
                    <MapPin size={28} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.3em] mb-1">Operational Base</p>
                    <p className="text-lg md:text-xl font-bold text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-6">
            <a 
              href={PERSONAL_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="glass-card p-10 rounded-[40px] flex flex-col items-center justify-center gap-4 text-white group hover:translate-y-[-5px] transition-all duration-500"
            >
              <div className="w-16 h-16 glass-card rounded-3xl flex items-center justify-center group-hover:bg-white group-hover:text-dark transition-all duration-500">
                <Github size={32} />
              </div>
              <span className="font-bold uppercase tracking-widest text-sm">GitHub</span>
              <ExternalLink size={14} className="opacity-40" />
            </a>

            <a 
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="glass-card p-10 rounded-[40px] flex flex-col items-center justify-center gap-4 text-white group hover:translate-y-[-5px] transition-all duration-500"
            >
              <div className="w-16 h-16 glass-card rounded-3xl flex items-center justify-center group-hover:bg-[#0077b5] group-hover:text-white transition-all duration-500">
                <Linkedin size={32} />
              </div>
              <span className="font-bold uppercase tracking-widest text-sm">LinkedIn</span>
              <ExternalLink size={14} className="opacity-40" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
