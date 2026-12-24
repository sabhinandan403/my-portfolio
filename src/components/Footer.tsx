import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Button } from '@/components/ui/neu/button';
import { PREVIOUS_VERSION, RELEASES } from '../data/changelog';
import { FileText, ArrowUp, ChevronDown } from 'lucide-react';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const [showChanges, setShowChanges] = useState(false);
  const current = RELEASES[0];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line dark:border-white/[0.08] bg-canvas dark:bg-night pt-10 pb-24 sm:pb-10 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white dark:bg-night-surface border border-line dark:border-white/[0.1] flex items-center justify-center font-mono font-bold text-xs text-stone-800 dark:text-snow dark:shadow-none">
              AK
            </div>
            <div>
              <div className="font-semibold text-stone-900 dark:text-snow text-xs">{PORTFOLIO_DATA.personal.name}</div>
              <div className="text-xs text-stone-500 dark:text-dim font-mono">Database &amp; Data Engineer</div>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-xs font-mono text-stone-600 dark:text-mist">
            <a href="#experience" className="py-1.5 hover:text-stone-900 dark:hover:text-snow transition-colors">Experience</a>
            <a href="#architectures" className="py-1.5 hover:text-accent-ink transition-colors">Deliverables</a>
            <a href="#projects" className="py-1.5 hover:text-stone-900 dark:hover:text-snow transition-colors">Projects</a>
            <a href="#skills" className="py-1.5 hover:text-stone-900 dark:hover:text-snow transition-colors">Skills</a>
            <a href="#credentials" className="py-1.5 hover:text-stone-900 dark:hover:text-snow transition-colors">Credentials</a>
            <button onClick={onOpenResume} className="hover:text-accent-ink transition-colors flex items-center gap-1 cursor-pointer">
              <FileText className="w-3 h-3 text-accent-ink" /> Resume
            </button>
            <a href="#contact" className="py-1.5 hover:text-accent-ink transition-colors">Contact</a>
          </div>

          {/* Scroll to top */}
          <Button onClick={scrollToTop} size="sm" className="font-mono text-xs" title="Scroll to top">
            <ArrowUp className="size-3.5" />
            Top
          </Button>
        </div>

        {/* Version */}
        <div className="pt-6 border-t border-line/60 dark:border-white/[0.04] space-y-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-3 text-xs font-mono text-stone-600 dark:text-mist">
            <span>
              <strong className="font-semibold text-stone-900 dark:text-snow">{current.version}</strong> &middot; Updated {current.date}
            </span>
            <Button
              onClick={() => setShowChanges((open) => !open)}
              aria-expanded={showChanges}
              aria-controls="whats-new"
              size="sm"
              className="font-mono text-xs"
            >
              What&apos;s new
              <ChevronDown className={`size-3.5 transition-transform ${showChanges ? 'rotate-180' : ''}`} />
            </Button>
            <a href={PREVIOUS_VERSION.href} className="py-1.5 underline underline-offset-4 hover:text-stone-900 dark:hover:text-snow transition-colors">
              View the older {PREVIOUS_VERSION.label} design
            </a>
          </div>

          <ol id="whats-new" hidden={!showChanges} className="space-y-4 max-w-2xl">
            {RELEASES.map((release) => (
              <li key={release.version} className="grid grid-cols-1 sm:grid-cols-[7rem_1fr] gap-1 sm:gap-4 text-sm">
                <div className="font-mono text-stone-900 dark:text-snow">
                  {release.version}
                  <div className="text-stone-500 dark:text-mist">{release.date}</div>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-stone-600 dark:text-mist leading-relaxed">
                  {release.changes.map((change) => (
                    <li key={change}>{change}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom line */}
        <div className="pt-6 border-t border-line/60 dark:border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-stone-500 dark:text-dim">
          <div>
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}.
          </div>
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noreferrer"
              className="py-1.5 hover:text-stone-900 dark:hover:text-snow transition-colors"
            >
              GitHub
            </a>
            <span>&bull;</span>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="py-1.5 hover:text-stone-900 dark:hover:text-snow transition-colors"
            >
              LinkedIn
            </a>
            <span>&bull;</span>
            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="py-1.5 hover:text-stone-900 dark:hover:text-snow text-accent-ink transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
