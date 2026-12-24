import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FileText, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line dark:border-white/[0.08] bg-canvas dark:bg-night py-10 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white dark:bg-night-surface border border-line dark:border-white/[0.1] flex items-center justify-center font-mono font-bold text-xs text-stone-800 dark:text-snow dark:shadow-none">
              AK
            </div>
            <div>
              <div className="font-semibold text-stone-900 dark:text-snow text-xs">{PORTFOLIO_DATA.personal.name}</div>
              <div className="text-[10px] text-stone-500 dark:text-dim font-mono">Data &amp; AI Engineer</div>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-xs font-mono text-stone-600 dark:text-mist">
            <a href="#architectures" className="hover:text-accent transition-colors">Deliverables</a>
            <a href="#experience" className="hover:text-stone-900 dark:hover:text-snow transition-colors">Experience</a>
            <a href="#projects" className="hover:text-stone-900 dark:hover:text-snow transition-colors">Projects</a>
            <a href="#skills" className="hover:text-stone-900 dark:hover:text-snow transition-colors">Skills</a>
            <a href="#credentials" className="hover:text-stone-900 dark:hover:text-snow transition-colors">Credentials</a>
            <button onClick={onOpenResume} className="hover:text-accent transition-colors flex items-center gap-1 cursor-pointer">
              <FileText className="w-3 h-3 text-accent" /> Resume
            </button>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-white dark:bg-night-surface border border-line dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.18] text-stone-600 dark:text-mist hover:text-stone-900 dark:hover:text-snow transition-colors text-xs flex items-center gap-1 font-mono cursor-pointer dark:shadow-none"
            title="Scroll to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </button>
        </div>

        {/* Bottom line */}
        <div className="pt-6 border-t border-line/60 dark:border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-stone-500 dark:text-dim">
          <div>
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}. All systems operational (99.4% SLA).
          </div>
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-900 dark:hover:text-snow transition-colors"
            >
              GitHub
            </a>
            <span>&bull;</span>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-900 dark:hover:text-snow transition-colors"
            >
              LinkedIn
            </a>
            <span>&bull;</span>
            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent text-accent/90 transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
