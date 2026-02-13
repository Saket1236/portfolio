import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowDown, Play, Activity, Cpu, Terminal as TerminalIcon, Code2, Zap, Wifi, Database, Layers, Battery, Signal, Radio } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  const [phase, setPhase] = useState<'typing' | 'role' | 'glitch' | 'name' | 'error'>('typing');

  useEffect(() => {
    const typingDuration = 2000;
    const typingTimer = setTimeout(() => {
      setPhase('role');
    }, typingDuration + 500);

    const startAnimationLoop = () => {
      setTimeout(() => {
        setPhase('error');
        setTimeout(() => {
          setPhase('glitch');
          setTimeout(() => {
            setPhase('name');
            setTimeout(() => {
              setPhase('glitch');
              setTimeout(() => {
                setPhase('role');
                startAnimationLoop();
              }, 500);
            }, 6000);
          }, 600);
        }, 1500);
      }, 3000);
    };

    const loopInitiator = setTimeout(() => {
      startAnimationLoop();
    }, typingDuration + 1000);

    return () => {
      clearTimeout(typingTimer);
      clearTimeout(loopInitiator);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const getDisplayText = () => {
    if (phase === 'typing') return '';
    if (phase === 'error') return 'APPLICATION DEVELOPER';
    if (phase === 'role' || (phase === 'glitch' && Math.random() > 0.5)) return 'Digital Innovator';
    return PERSONAL_INFO.name;
  };

  const currentText = getDisplayText();

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-4 sm:px-6 overflow-hidden pt-24 pb-32">
      {/* Background Decorative Layers */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[500px] bg-neonBlue/5 blur-[180px] opacity-40 rounded-full pointer-events-none"></div>

      {/* iOS STYLE SYSTEM INDICATORS (TOP RIGHT) */}
      <div className="absolute top-28 right-8 flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity duration-500 z-20">
         <div className="flex items-center gap-1.5 font-mono text-[9px] text-white">
            <Signal size={12} className="text-neonBlue" />
            <span>5G_SYS</span>
         </div>
         <div className="flex items-center gap-1.5 font-mono text-[9px] text-white">
            <span>98%</span>
            <Battery size={14} className="text-emerald-400 rotate-90" />
         </div>
      </div>

      {/* PC HUD Elements - Left Side */}
      <div className="hidden sm:block absolute top-[25%] left-[5%] glass-card p-4 rounded-2xl rotate-[-6deg] opacity-40 hover:opacity-90 transition-all duration-700 animate-float pointer-events-none scale-75 md:scale-90 lg:scale-100 z-10">
         <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-neonBlue/20 flex items-center justify-center">
               <Activity size={16} className="text-neonBlue" />
            </div>
            <div>
               <p className="text-[10px] font-black text-white uppercase tracking-tighter">Neural Engine</p>
               <p className="text-[8px] text-gray-500 font-mono">STATUS: OPTIMIZED</p>
            </div>
         </div>
         <div className="flex gap-1 h-8 items-end">
            {[40, 70, 45, 90, 65, 30, 85].map((h, i) => (
              <div key={i} className="w-1 bg-neonBlue/40 rounded-t-sm animate-pulse" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}></div>
            ))}
         </div>
      </div>

      {/* PC HUD Elements - Right Side (Floating Data Node) */}
      <div className="hidden lg:block absolute bottom-[20%] right-[8%] glass-card p-6 rounded-[2.5rem] rotate-[8deg] opacity-30 hover:opacity-80 transition-all duration-700 animate-float-delayed pointer-events-none z-10">
         <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-neonPurple/40 flex items-center justify-center animate-spin-slow">
               <Cpu size={24} className="text-neonPurple" />
            </div>
            <div className="text-center">
               <p className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mb-1">Logic_Core_v2</p>
               <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-neonPurple animate-pulse"></span>
                  <span className="w-2 h-2 rounded-full bg-neonPurple opacity-50"></span>
                  <span className="w-2 h-2 rounded-full bg-neonPurple opacity-30"></span>
               </div>
            </div>
         </div>
      </div>

      {/* Mobile Decorative Elements */}
      <div className="absolute top-[12%] left-[5%] sm:left-[10%] glass-card p-2 px-4 rounded-full border-white/20 opacity-30 animate-float pointer-events-none flex items-center gap-2">
        <Radio size={12} className="text-neonBlue animate-pulse" />
        <span className="text-[8px] font-mono text-white tracking-[0.3em] uppercase">Stream_v2.0</span>
      </div>

      <div className="text-center z-10 hero-container relative w-full max-w-7xl mx-auto flex flex-col items-center">
        <div className="mt-8 sm:mt-12 mb-6 sm:mb-8 relative">
          <div className="absolute -inset-4 bg-neonBlue/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md font-mono text-neonBlue tracking-[0.2em] sm:tracking-[0.3em] text-[8px] sm:text-[10px] uppercase animate-pulse">
            Establishing Secure Protocol...
          </span>
        </div>
        
        <div className="min-h-[10rem] sm:min-h-[12rem] md:min-h-[16rem] mb-6 sm:mb-10 flex items-center justify-center relative px-2 w-full">
          <h1 
            className={`font-black text-white tracking-tighter transition-all duration-300 leading-[1] hero-title 
            text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl
            ${phase === 'glitch' ? 'animate-glitch text-neonBlue scale-105 opacity-80' : 
              phase === 'error' ? 'animate-error-glitch red-glitch-text scale-95' : ''
            }`}
          >
            {phase === 'glitch' ? (
              <span className="ghost-text whitespace-normal md:whitespace-nowrap" data-text={currentText}>{currentText}</span>
            ) : phase === 'error' ? (
              <span className="flex flex-col items-center">
                <span className="text-red-500 opacity-40 text-[8px] sm:text-[10px] md:text-[14px] font-mono tracking-[1em] sm:tracking-[1.5em] mb-4 uppercase">System Error_0x44</span>
                <span className="whitespace-normal md:whitespace-nowrap">{currentText}</span>
              </span>
            ) : (
              phase !== 'typing' && (
                <span className="whitespace-normal md:whitespace-nowrap block w-full px-4">
                  <span className="inline-block mr-2 sm:mr-3 md:mr-5">{currentText.split(' ')[0]}</span>
                  <span className="bg-gradient-to-r from-neonBlue via-white to-neonPurple bg-clip-text text-transparent inline-block">
                    {currentText.split(' ').slice(1).join(' ')}
                  </span>
                </span>
              )
            )}
          </h1>
        </div>

        <p className="text-base sm:text-lg md:text-2xl text-gray-400 max-w-2xl md:max-w-3xl mx-auto mb-8 sm:mb-12 font-light leading-relaxed animate-in fade-in duration-1000 delay-500 px-6">
          {PERSONAL_INFO.tagline}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-12 sm:mb-16 animate-in fade-in duration-1000 delay-700 w-full px-8 sm:px-0">
          <button 
            onClick={() => scrollToSection('projects')} 
            className="group relative w-full sm:w-auto px-8 py-3.5 sm:px-10 sm:py-4 bg-white text-dark font-black uppercase tracking-widest rounded-2xl sm:rounded-full transition-all duration-500 overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] flex items-center justify-center"
          >
            <span className="relative z-10 transition-transform group-hover:scale-105">Explore Grid</span>
            <div className="absolute inset-0 bg-gradient-to-r from-neonBlue to-neonPurple opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
          
          <a 
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 sm:px-10 sm:py-4 glass-card border-white/10 text-white font-black uppercase tracking-widest rounded-2xl sm:rounded-full hover:border-white/40 transition-all duration-500 transform active:scale-95 flex items-center justify-center bg-white/[0.02]"
          >
            Link Up
          </a>
        </div>
        
        <div className="flex justify-center gap-6 sm:gap-10 animate-in fade-in duration-1000 delay-1000 mb-12 md:mb-0">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="glass-card p-3 rounded-full text-gray-400 hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all transform hover:-translate-y-1"><Github size={20} className="sm:w-6 sm:h-6" /></a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card p-3 rounded-full text-gray-400 hover:text-white hover:shadow-[0_0_15px_rgba(0,210,255,0.2)] transition-all transform hover:-translate-y-1"><Linkedin size={20} className="sm:w-6 sm:h-6" /></a>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="glass-card p-3 rounded-full text-gray-400 hover:text-white hover:shadow-[0_0_15px_rgba(157,80,187,0.2)] transition-all transform hover:-translate-y-1"><Mail size={20} className="sm:w-6 sm:h-6" /></a>
        </div>
      </div>
      
      {/* Scroll Button */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer flex flex-col items-center gap-1 group z-[60]" onClick={() => scrollToSection('education')}>
        <span className="text-[8px] sm:text-[10px] font-mono text-gray-500 uppercase tracking-[0.3em] group-hover:text-neonBlue transition-colors">Decrypt</span>
        <ArrowDown size={18} className="sm:w-[22px] sm:h-[22px] text-gray-500 group-hover:text-neonBlue transition-colors" />
      </div>
    </section>
  );
};

export default Hero;