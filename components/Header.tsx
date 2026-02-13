import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 300);
      }
    }, 4000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(glitchInterval);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        setMobileMenuOpen(false);
      }
    }
  };

  const logoUrl = "https://avatars.githubusercontent.com/u/175147289?v=4";

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 flex justify-center py-4 md:py-6 px-4 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-sm' : ''
      }`}
    >
      <div className={`flex items-center justify-between w-full max-w-6xl transition-all duration-500 px-6 py-3 rounded-full glass-card backdrop-blur-3xl ${
        isScrolled ? 'bg-white/[0.06] border-white/20' : 'bg-white/[0.03] border-white/10'
      }`}>
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border border-white/20 transform group-hover:scale-110 group-hover:border-neonBlue transition-all duration-500 drop-shadow-[0_0_10px_rgba(0,210,255,0.3)] bg-dark">
            <img 
              src={logoUrl} 
              alt="Saket Kulthe Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className={`text-base md:text-lg font-bold text-white tracking-tight transition-all duration-300 ${isGlitching ? 'animate-glitch text-neonBlue' : ''}`}>
            Saket <span className="text-neonBlue">Kulthe</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative text-[11px] font-bold text-gray-400 hover:text-white transition-all uppercase tracking-[0.2em] group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-neonBlue to-neonPurple transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href={PERSONAL_INFO.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="ml-4 px-6 py-2 bg-white/10 hover:bg-white text-white hover:text-dark text-[11px] font-black uppercase tracking-[0.2em] rounded-full transition-all duration-300 border border-white/20"
          >
            Connect
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2 glass-card rounded-full" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-dark/95 backdrop-blur-2xl" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="relative glass-card w-full max-w-sm rounded-[32px] p-8 flex flex-col items-center gap-8 animate-in zoom-in-95 duration-300 shadow-2xl">
            <button className="absolute top-6 right-6 text-white glass-card p-2 rounded-full" onClick={() => setMobileMenuOpen(false)}>
              <X size={20} />
            </button>
            <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border-2 border-neonBlue shadow-[0_0_20px_rgba(0,210,255,0.4)] bg-dark">
              <img 
                src={logoUrl} 
                alt="Saket Kulthe Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="w-full text-center py-3 text-lg font-bold text-gray-400 hover:text-neonBlue transition-all uppercase tracking-widest border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a 
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)} 
              className="w-full text-center px-8 py-4 bg-gradient-to-r from-neonBlue to-neonPurple text-white font-black uppercase tracking-widest rounded-full mt-4 shadow-lg shadow-neonBlue/20"
            >
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;