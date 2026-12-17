import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

interface NavbarProps {
  onAdminToggle?: () => void;
  onDownloadCV: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certificates', href: '#certificates', id: 'certificates' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onDownloadCV }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      setIsScrolled(scrollTop > 50);
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0);

      // Highlight Contact when scrolled to the bottom of the page
      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 20) {
        setActiveSection(NAV_LINKS[NAV_LINKS.length - 1].id);
        return;
      }

      const scrollPosition = scrollTop + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const link = NAV_LINKS[i];
        const section = document.querySelector(link.href);
        if (section instanceof HTMLElement) {
          const sectionTop = section.getBoundingClientRect().top + scrollTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleCVClick = () => {
    setIsMobileMenuOpen(false);
    onDownloadCV();
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 motion-reduce:transition-none ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-2xl shadow-slate-950/50 py-3'
          : 'bg-slate-950/40 backdrop-blur-sm py-5'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-800/30 pointer-events-none">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-cyan-500 via-cyan-300 to-sky-400 shadow-[0_0_10px_rgba(34,211,238,0.65)] will-change-transform transition-transform duration-75 ease-out motion-reduce:transition-none"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Brand Logo - SK Only */}
          <button
            onClick={() => scrollTo('#home')}
            className="group relative text-xl font-extrabold text-cyan-400 tracking-wider hover:text-cyan-300 transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.5)] flex items-center outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-md px-1"
            aria-label="Go to top"
          >
            <span>SK</span>
            <span className="absolute -bottom-0.5 left-1 right-1 h-[2px] bg-cyan-400 rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 motion-reduce:transition-none" />
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`group relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                    isActive
                      ? 'text-cyan-400 font-semibold'
                      : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-900/50'
                  }`}
                >
                  <span>{link.label}</span>
                  {/* Animated Active / Hover Underline */}
                  <span
                    className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 origin-center transition-all duration-300 motion-reduce:transition-none ${
                      isActive
                        ? 'scale-x-100 opacity-100 shadow-[0_0_8px_rgba(34,211,238,0.6)]'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-70'
                    }`}
                  />
                </button>
              );
            })}

            {/* Download CV Button with Shine Sweep */}
            <button
              onClick={handleCVClick}
              className="btn-shine group ml-3 px-4 py-2 text-sm font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 active:bg-cyan-500 rounded-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-400/35 flex items-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
            >
              <Download className="w-4 h-4 text-slate-950 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>CV</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="relative w-10 h-10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu
                className={`w-6 h-6 absolute transition-all duration-300 motion-reduce:transition-none ${
                  isMobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                className={`w-6 h-6 text-cyan-400 absolute transition-all duration-300 motion-reduce:transition-none ${
                  isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (smooth open & close) */}
        <div
          aria-hidden={!isMobileMenuOpen}
          className={`lg:hidden grid transition-all duration-300 ease-out motion-reduce:transition-none ${
            isMobileMenuOpen
              ? 'grid-rows-[1fr] opacity-100 mt-4'
              : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none invisible'
          }`}
        >
          <div className="overflow-hidden">
            <div className="pb-5 pt-4 px-4 bg-slate-900/95 backdrop-blur-2xl shadow-2xl rounded-2xl border border-slate-800">
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.href}
                      onClick={() => scrollTo(link.href)}
                      className={`px-4 py-3 text-left font-medium rounded-xl transition-all duration-300 flex items-center justify-between outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 motion-reduce:transition-none ${
                        isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
                      } ${
                        isActive
                          ? 'text-cyan-400 font-semibold bg-slate-950/60 border border-cyan-500/20'
                          : 'text-slate-200 hover:text-cyan-400 hover:bg-slate-950/40 border border-transparent'
                      }`}
                      style={{
                        transitionDelay: isMobileMenuOpen ? `${idx * 35}ms` : '0ms',
                      }}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                      )}
                    </button>
                  );
                })}

                <button
                  onClick={handleCVClick}
                  className={`btn-shine mt-3 px-4 py-3 text-center font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 active:bg-cyan-500 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/15 outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 motion-reduce:transition-none ${
                    isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                  }`}
                  style={{
                    transitionDelay: isMobileMenuOpen ? `${NAV_LINKS.length * 35}ms` : '0ms',
                  }}
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};