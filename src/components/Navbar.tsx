import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FileText, Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);

      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100)));
      }

      // Detect active section
      const sections = ['hero', 'architectures', 'experience', 'projects', 'skills', 'credentials', 'contact'];
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Deliverables', href: '#architectures', id: 'architectures' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Credentials', href: '#credentials', id: 'credentials' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
 scrolled 
        ? 'bg-canvas/95 dark:bg-night/95 backdrop-blur-xl border-b border-line dark:border-white/[0.08] shadow-md shadow-stone-900/5 dark:shadow-2xl dark:shadow-black/80' 
        : 'bg-canvas/80 dark:bg-night/70 backdrop-blur-md border-b border-line/60 dark:border-white/[0.04]'
    }`}>
      
      {/* Linear Indigo Micro Progress Line at top of Navbar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-linear-to-r from-accent/40 via-accent to-accent-hover transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-4">
          
          {/* Brand Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <a href="#" className="flex items-center gap-2.5 text-stone-900 dark:text-snow hover:text-accent transition-colors group">
              <div className="w-7 h-7 rounded-lg bg-white dark:bg-night-raised border border-line dark:border-white/[0.12] flex items-center justify-center font-mono font-bold text-xs text-stone-900 dark:text-snow group-hover:border-accent/60 transition-colors dark:shadow-none">
                AK
              </div>
              <span className="font-semibold text-xs sm:text-sm tracking-tight">
                {PORTFOLIO_DATA.personal.name}
              </span>
            </a>

            <span className="hidden xl:inline-flex text-[11px] font-mono text-stone-500 dark:text-dim pl-2.5 border-l border-line dark:border-white/[0.08] select-none">
              Data &amp; AI Engineer
            </span>
          </div>

          {/* Unified Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5 flex-1 max-w-2xl">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-150 relative ${
 isActive
                      ? 'text-accent dark:text-snow bg-accent/10 dark:bg-white/[0.06] font-semibold'
                      : 'text-stone-600 dark:text-mist hover:text-stone-900 dark:hover:text-snow hover:bg-stone-200/50 dark:hover:bg-white/[0.03]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-[1.5px] bg-accent rounded-full shadow-xs shadow-accent" />
                  )}
                </a>
              );
            })}

            {/* Resume Link */}
            <button
              onClick={onOpenResume}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-stone-600 dark:text-mist hover:text-accent hover:bg-stone-200/50 dark:hover:bg-white/[0.03] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>Resume</span>
            </button>
          </nav>

          {/* Right Actions: Theme Toggle & Connect CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white dark:bg-night-raised border border-line dark:border-white/[0.08] text-stone-600 dark:text-mist hover:text-stone-900 dark:hover:text-snow hover:border-stone-400 dark:hover:border-white/[0.18] transition-colors cursor-pointer dark:shadow-none"
              title={theme === 'dark' ? 'Switch to Warm Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-stone-700" />
              )}
            </button>

            <a
              href="#contact"
              className="hidden sm:flex px-3.5 py-1.5 rounded-lg bg-accent hover:bg-accent-hover text-white dark:text-snow font-semibold text-xs font-mono transition-all items-center gap-1 shadow-md shadow-accent/25 border border-white/[0.1] active:scale-95 cursor-pointer"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {/* Mobile Menu Trigger */}
            <div className="flex lg:hidden items-center gap-1">
              <button
                onClick={onOpenResume}
                className="p-1.5 rounded-lg bg-white dark:bg-white/[0.04] text-stone-600 dark:text-mist text-xs font-mono flex items-center gap-1 border border-line dark:border-transparent"
                title="Resume"
              >
                <FileText className="w-3.5 h-3.5 text-accent" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-stone-600 dark:text-mist hover:text-stone-900 dark:hover:text-snow"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-line dark:border-white/[0.08] px-2 pt-3 pb-5 space-y-2 bg-canvas dark:bg-night">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-xs font-mono text-stone-600 dark:text-mist hover:text-accent dark:hover:text-snow hover:bg-stone-200/50 dark:hover:bg-white/[0.04]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono text-accent hover:bg-stone-200/50 dark:hover:bg-white/[0.04] flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> View Resume
            </button>
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 rounded-lg bg-accent text-white dark:text-snow font-semibold text-xs font-mono flex items-center justify-center shadow-md shadow-accent/25"
              >
                Get in Touch
              </a>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
