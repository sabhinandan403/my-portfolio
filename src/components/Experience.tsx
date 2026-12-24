import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MapPin, ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';

/** Longer lists start with this many points and a button for the rest. */
const PREVIEW_COUNT = 5;

export const Experience: React.FC = () => {
  const [activeExpId, setActiveExpId] = useState<string>(PORTFOLIO_DATA.experiences[0].id);

  const activeExperience = PORTFOLIO_DATA.experiences.find(e => e.id === activeExpId) || PORTFOLIO_DATA.experiences[0];

  const [showAll, setShowAll] = useState(false);
  const shownHighlights = showAll ? activeExperience.highlights : activeExperience.highlights.slice(0, PREVIEW_COUNT);

  return (
    <section id="experience" className="py-12 sm:py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-accent-ink uppercase tracking-wider">
            Chronology &amp; Impact
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-snow tracking-tight">
            Work Experience
          </h2>
          <p className="text-stone-600 dark:text-mist text-sm max-w-2xl">
            Payments databases, data pipelines and full-stack work, newest first.
          </p>
        </div>

        {/* Chronology Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Company Selector Column */}
          <div className="md:col-span-4 space-y-2">
            {PORTFOLIO_DATA.experiences.map((exp) => {
              const isActive = exp.id === activeExpId;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveExpId(exp.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all flex items-start justify-between group cursor-pointer ${
 isActive
                      ? 'bg-white dark:bg-night-surface border-l-2 border-l-accent border-y border-r border-line dark:border-white/[0.1] shadow-md dark:shadow-lg dark:shadow-black/40'
                      : 'hover:bg-stone-200/50 dark:hover:bg-night-surface/60 border border-transparent text-stone-600 dark:text-mist'
                  }`}
                >
                  <div>
                    <div className={`font-semibold text-xs sm:text-sm ${isActive ? 'text-stone-900 dark:text-snow' : 'text-stone-600 dark:text-mist group-hover:text-stone-900 dark:group-hover:text-snow'}`}>
                      {exp.company}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-mist mt-0.5">{exp.role}</div>
                    <div className="text-xs font-mono text-stone-500 dark:text-dim mt-1">{exp.period}</div>
                  </div>
                  <ChevronRight className={`w-4 h-4 mt-1 transition-transform ${isActive ? 'text-accent-ink translate-x-0.5' : 'text-transparent group-hover:text-stone-400 dark:group-hover:text-dim'}`} />
                </button>
              );
            })}
          </div>

          {/* Detailed Experience Card */}
          <div className="md:col-span-8 editorial-card rounded-xl p-6 sm:p-8 space-y-6">
            
            {/* Header */}
            <div className="space-y-2 pb-5 border-b border-line dark:border-white/[0.08]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-stone-900 dark:text-snow">
                  {activeExperience.role} <span className="text-accent-ink font-normal">@ {activeExperience.company}</span>
                </h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-canvas dark:bg-night border border-line dark:border-white/[0.08] text-stone-700 dark:text-snow">
                  {activeExperience.period}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-stone-500 dark:text-mist">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-accent-ink" />
                  {activeExperience.location}
                </span>
                <span>&bull;</span>
                <span className="text-stone-800 dark:text-snow font-medium">
                  Project: {activeExperience.projectGroup}
                </span>
              </div>
            </div>

            {/* Bullet Points */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-dim">
                Key Accomplishments &amp; Deliverables
              </div>

              <ul className="space-y-3">
                {shownHighlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-stone-600 dark:text-mist">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {activeExperience.highlights.length > PREVIEW_COUNT && (
                <Button
                  onClick={() => setShowAll((open) => !open)}
                  aria-expanded={showAll}
                  size="sm"
                  className="font-mono text-xs"
                >
                  {showAll ? 'Show fewer' : `Show all ${activeExperience.highlights.length} points`}
                  <ChevronDown className={`size-3.5 transition-transform ${showAll ? 'rotate-180' : ''}`} />
                </Button>
              )}
            </div>

            {/* Tech Stack Pills */}
            <div className="pt-4 border-t border-line dark:border-white/[0.08] space-y-2">
              <div className="text-xs font-mono text-stone-500 dark:text-dim">Technologies Leveraged:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeExperience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-canvas dark:bg-night border border-line dark:border-white/[0.08] text-stone-700 dark:text-snow"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
