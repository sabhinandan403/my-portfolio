import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Database, Layers, Cpu, Server, BarChart3, Compass } from 'lucide-react';

export const SkillsMatrix: React.FC = () => {
  const [activeTabTitle, setActiveTabTitle] = useState<string>(PORTFOLIO_DATA.skillCategories[0].title);

  const activeCategory = PORTFOLIO_DATA.skillCategories.find(c => c.title === activeTabTitle) || PORTFOLIO_DATA.skillCategories[0];

  const getTabIcon = (iconName: string) => {
    switch (iconName) {
      case 'Database': return Database;
      case 'Layers': return Layers;
      case 'Cpu': return Cpu;
      case 'Server': return Server;
      case 'BarChart3': return BarChart3;
      default: return Compass;
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-accent uppercase tracking-wider">
            Technical Competencies
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-snow tracking-tight">
            Skills Architecture
          </h2>
          <p className="text-stone-600 dark:text-mist text-sm max-w-2xl">
            Categorized capabilities spanning large-scale data engineering, Gen AI agent development, and high-performance backend systems.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const Icon = getTabIcon(cat.icon);
            const isActive = cat.title === activeTabTitle;
            return (
              <button
                key={cat.title}
                onClick={() => setActiveTabTitle(cat.title)}
                className={`px-4 py-2.5 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
 isActive
                    ? 'bg-accent text-white dark:text-snow font-semibold shadow-xs'
                    : 'bg-white dark:bg-night-surface border border-line dark:border-white/[0.08] hover:border-stone-400 dark:hover:border-white/[0.18] text-stone-600 dark:text-mist hover:text-stone-900 dark:hover:text-snow  dark:shadow-none'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Skill Category Card */}
        <div className="editorial-card rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-line dark:border-white/[0.08]">
            <h3 className="text-lg font-bold text-stone-900 dark:text-snow flex items-center gap-2">
              <span>{activeCategory.title}</span>
            </h3>
            <span className="text-xs font-mono text-stone-500 dark:text-dim">
              {activeCategory.skills.length} Core Competencies
            </span>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-lg bg-canvas dark:bg-night border border-line dark:border-white/[0.06] space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-stone-900 dark:text-snow">
                    {skill.name}
                  </span>
                  <span className="text-[10px] font-mono text-accent font-semibold">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Meter */}
                <div className="w-full h-1.5 bg-stone-200 dark:bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-accent to-accent-hover rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                {/* Skill Tags */}
                {skill.tags && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {skill.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-white/[0.04] text-stone-600 dark:text-mist border border-line dark:border-transparent"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
