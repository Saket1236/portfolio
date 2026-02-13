import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-16 md:mb-24 text-center relative px-4">
      {/* Decorative blurred blob behind title */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-neonBlue/10 blur-3xl rounded-full pointer-events-none"></div>
      
      <div className="relative">
        <h2 className="text-4xl md:text-6xl font-black bg-gradient-to-br from-white via-white to-white/20 bg-clip-text text-transparent inline-block uppercase tracking-tight italic pb-2 px-2 leading-tight">
          {title}
        </h2>
        
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="h-[2px] w-12 bg-neonBlue rounded-full shadow-[0_0_10px_#00d2ff]"></div>
          <div className="h-[2px] w-6 bg-neonPurple rounded-full opacity-50"></div>
        </div>

        {subtitle && (
          <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-xs md:text-sm font-light tracking-widest uppercase opacity-70 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default SectionTitle;