import React, { useState, useEffect } from 'react';
import { Loader2, Smartphone, Code2, Globe, Cpu, Sparkles, ArrowLeft, RefreshCw, Maximize2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailViewProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ project, onClose }) => {
  const [videoLoading, setVideoLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Auto-reveal the iframe after a short delay to prevent "blank screen" symptoms
    // if the browser doesn't fire the onLoad event immediately.
    const timer = setTimeout(() => {
      setVideoLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [refreshKey, project.id]);

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    
    if (url.includes('drive.google.com')) {
      // Extract the file ID correctly
      const match = url.match(/\/file\/d\/([^\/]+)/);
      if (match && match[1]) {
        // Construct a clean preview URL with autoplay and mute to ensure visibility and motion
        return `https://drive.google.com/file/d/${match[1]}/preview?autoplay=1&mute=1`;
      }
      return url;
    }

    if (url.includes('/embed/')) return url;

    // YouTube handling
    let videoId = '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      videoId = match[2];
    }

    if (videoId) return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
    return url;
  };

  const embedUrl = getEmbedUrl(project.videoLink || '');

  const handleRefresh = () => {
    setVideoLoading(true);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen w-full bg-dark flex flex-col md:flex-row relative animate-in fade-in duration-700 overflow-x-hidden">
      {/* Media Section (Left) - Takes more space on tablet/desktop for better visibility */}
      <div className="w-full md:w-[50%] lg:w-[45%] flex-shrink-0 bg-black flex flex-col items-center justify-center p-6 sm:p-10 border-b md:border-b-0 md:border-r border-white/5 min-h-[80vh] md:min-h-screen relative pt-24 md:pt-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-neonBlue/10 via-transparent to-neonPurple/10 pointer-events-none"></div>
        
        {/* Device Container - Strict 9:16 for Mobile Recordings */}
        <div className="relative w-full max-w-[300px] sm:max-w-[340px] aspect-[9/16] z-10">
          
          {/* Hardware Frame (Now as a background layer so it never blocks clicks) */}
          <div className="absolute -inset-4 bg-[#0a0a0a] rounded-[3.8rem] shadow-[0_0_80px_rgba(0,0,0,1)] border border-white/5 -z-10 ring-1 ring-white/10"></div>
          
          {/* Main Video Viewport */}
          <div className="relative w-full h-full bg-[#050505] rounded-[3rem] overflow-hidden shadow-2xl group/player">
            
            {/* Minimalist Loading Indicator */}
            {videoLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-dark gap-3">
                <Loader2 size={32} className="text-neonBlue animate-spin opacity-40" />
                <p className="text-[10px] font-mono text-gray-700 uppercase tracking-widest">Buffer_Sync...</p>
              </div>
            )}
            
            {/* The actual Iframe Player - Placed on top for full clickability */}
            {embedUrl ? (
              <iframe
                key={`${project.id}-${refreshKey}`}
                src={embedUrl}
                className="w-full h-full border-none relative z-10"
                title={`${project.title} Demo`}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                onLoad={() => setVideoLoading(false)}
              ></iframe>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-6 bg-dark-lighter px-8 text-center">
                <Smartphone size={32} className="text-neonBlue opacity-10" />
                <p className="text-[10px] text-gray-800 font-mono uppercase tracking-widest">Stream_Offline</p>
              </div>
            )}
            
            {/* Visual Polish: Subtle Glass Overlay (Non-interactive) */}
            <div className="absolute inset-0 pointer-events-none z-20 rounded-[3rem] ring-1 ring-inset ring-white/10 opacity-30"></div>
          </div>

          {/* Device Notch (Pointer-events-none to prevent blocking player controls) */}
          <div className="absolute top-0 inset-x-0 h-6 flex justify-center items-start z-30 pointer-events-none">
            <div className="w-24 h-4 bg-black rounded-b-2xl border-x border-b border-white/5 opacity-80"></div>
          </div>
        </div>

        {/* Action Controls - Clear of the player area */}
        <div className="mt-12 flex gap-4 w-full max-w-[300px] sm:max-w-[340px] z-20">
          <a 
            href={project.videoLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-1 py-4 bg-white/[0.03] border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl flex items-center justify-center gap-2 hover:bg-white hover:text-dark transition-all duration-500 backdrop-blur-md shadow-xl"
          >
            <Maximize2 size={14} />
            Source
          </a>
          <button 
            onClick={handleRefresh}
            className="flex-1 py-4 bg-white/[0.03] border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl flex items-center justify-center gap-2 hover:border-neonBlue hover:text-neonBlue transition-all duration-500 backdrop-blur-md"
          >
            <RefreshCw size={14} />
            Sync
          </button>
        </div>
      </div>

      {/* Content Section (Right) */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-dark/20 h-full">
        <div className="max-w-3xl mx-auto px-6 py-12 sm:p-12 md:p-16 lg:p-24 space-y-12 md:space-y-16">
          <header className="relative">
            <button 
              onClick={onClose}
              className="mb-12 flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Return to Grid
            </button>

            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-neonBlue/10 border border-neonBlue/20 text-neonBlue text-[8px] font-black uppercase tracking-[0.2em] flex items-center gap-1.5">
                <Sparkles size={12} />
                Technical Protocol
              </span>
              <div className="h-px flex-1 bg-white/5"></div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tighter">
              {project.title}
            </h1>
            <div className="flex items-center gap-4">
              <div className="h-1 w-20 bg-gradient-to-r from-neonBlue via-white to-neonPurple rounded-full shadow-[0_0_15px_#00d2ff]"></div>
              <span className="text-gray-600 font-mono text-[10px] uppercase tracking-[0.4em]">SYS_PRJ_{project.id.toUpperCase()}</span>
            </div>
          </header>

          <div className="grid gap-16">
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shadow-inner">
                    <Code2 size={20} className="text-neonBlue" />
                 </div>
                 <h3 className="text-[11px] font-mono text-gray-500 uppercase tracking-[0.4em] font-bold">The Brief</h3>
              </div>
              <p className="text-gray-300 text-lg md:text-2xl leading-relaxed font-light">
                {project.description}
              </p>
            </section>

            <section className="space-y-8">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shadow-inner">
                    <Cpu size={20} className="text-neonPurple" />
                 </div>
                 <h3 className="text-[11px] font-mono text-gray-500 uppercase tracking-[0.4em] font-bold">Tech Stack</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((t, i) => (
                  <div key={i} className="px-5 py-3 bg-white/[0.02] border border-white/10 rounded-2xl text-xs text-white font-mono flex items-center gap-3 hover:bg-white/[0.05] hover:border-white/20 transition-all cursor-default">
                    <div className="w-1.5 h-1.5 rounded-full bg-neonPurple shadow-[0_0_8px_rgba(157,80,187,0.6)]"></div>
                    {t}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <footer className="pt-20 border-t border-white/5 flex flex-col sm:flex-row gap-5">
            {project.link && (
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-[2] px-8 py-5 bg-white text-dark font-black uppercase tracking-widest rounded-2xl text-xs flex items-center justify-center gap-3 hover:bg-neonBlue hover:text-white transition-all duration-500 shadow-2xl"
              >
                <Globe size={20} />
                Access Repository
              </a>
            )}
            <button 
              onClick={onClose}
              className="flex-1 px-8 py-5 glass-card border-white/10 text-white font-black uppercase tracking-widest rounded-2xl text-xs flex items-center justify-center hover:bg-white/5 transition-all"
            >
              Exit Terminal
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailView;