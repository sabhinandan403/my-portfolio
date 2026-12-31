import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FileText, Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import { Switch } from '@/components/ui/neu/switch';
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
      const sections = ['hero', 'experience', 'architectures', 'projects', 'skills', 'credentials', 'contact'];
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
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Deliverables', href: '#architectures', id: 'architectures' },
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
            <a href="#" className="flex items-center gap-2.5 text-stone-900 dark:text-snow hover:text-accent-ink transition-colors group">
              <div className="w-7 h-7 rounded-lg bg-white dark:bg-night-raised border border-line dark:border-white/[0.12] flex items-center justify-center font-mono font-bold text-xs text-stone-900 dark:text-snow group-hover:border-accent/60 transition-colors dark:shadow-none">
                AK
              </div>
              <span className="font-semibold text-xs sm:text-sm tracking-tight">
                {PORTFOLIO_DATA.personal.name}
              </span>
            </a>

            <span className="hidden xl:inline-flex text-xs font-mono text-stone-500 dark:text-dim pl-2.5 border-l border-line dark:border-white/[0.08] select-none">
              Database &amp; Data Engineer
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
                      ? 'text-accent-ink dark:text-snow bg-accent/10 dark:bg-white/[0.06] font-semibold'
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
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-stone-600 dark:text-mist hover:text-accent-ink hover:bg-stone-200/50 dark:hover:bg-white/[0.03] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-accent-ink" />
              <span>Resume</span>
            </button>
          </nav>

          {/* Right Actions: Theme Toggle & Connect CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            
            {/* Theme Toggle Button */}
            <Switch
              checked={theme === 'dark'}
              onCheckedChange={toggleTheme}
              aria-label="Dark theme"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="[--neu-knob:#f4f2ee]"
            >
              {theme === 'dark' ? (
                <Moon className="size-3 text-stone-700" />
              ) : (
                <Sun className="size-3 text-amber-600" />
              )}
            </Switch>

            <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex font-mono text-xs font-semibold">
              <a href="#contact">
                Connect
                <ArrowUpRight className="size-3" />
              </a>
            </Button>

            {/* Mobile Menu Trigger */}
            <div className="flex lg:hidden items-center gap-1">
              <Button onClick={onOpenResume} size="icon-sm" aria-label="Resume" title="Resume">
                <FileText className="size-3.5 text-accent-ink" />
              </Button>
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
                className="block px-3 py-2 rounded-lg text-xs font-mono text-stone-600 dark:text-mist hover:text-accent-ink dark:hover:text-snow hover:bg-stone-200/50 dark:hover:bg-white/[0.04]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono text-accent-ink hover:bg-stone-200/50 dark:hover:bg-white/[0.04] flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> View Resume
            </button>
            <div className="pt-2">
              <Button asChild variant="accent" className="w-full font-mono text-xs font-semibold">
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  Get in Touch
                </a>
              </Button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
