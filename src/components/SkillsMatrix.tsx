import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/neu/tabs';
import { Database, Layers, Cpu, Server, BarChart3, Compass } from 'lucide-react';

/** Tab ids end up in HTML ids, which can't contain spaces. */
const tabId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const SkillsMatrix: React.FC = () => {
  const [activeTabTitle, setActiveTabTitle] = useState<string>(tabId(PORTFOLIO_DATA.skillCategories[0].title));

  const activeCategory = PORTFOLIO_DATA.skillCategories.find(c => tabId(c.title) === activeTabTitle) || PORTFOLIO_DATA.skillCategories[0];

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
    <section id="skills" className="py-12 sm:py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-accent-ink uppercase tracking-wider">
            Technical Competencies
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-snow tracking-tight">
            Skills
          </h2>
          <p className="text-stone-600 dark:text-mist text-sm max-w-2xl">
            What I use, grouped by area.
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeTabTitle} onValueChange={setActiveTabTitle} className="space-y-6">
        <TabsList aria-label="Skill categories">
          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const Icon = getTabIcon(cat.icon);
            return (
              <TabsTrigger key={cat.title} value={tabId(cat.title)} className="font-mono text-xs">
                <Icon className="size-3.5" />
                {cat.title}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {/* Selected Skill Category Card */}
        {PORTFOLIO_DATA.skillCategories.map((cat) => (
        <TabsContent key={cat.title} value={tabId(cat.title)}>
        <div className="editorial-card rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-line dark:border-white/[0.08]">
            <h3 className="text-lg font-bold text-stone-900 dark:text-snow flex items-center gap-2">
              <span>{activeCategory.title}</span>
            </h3>
            <span className="text-xs font-mono text-stone-500 dark:text-dim">
              {activeCategory.skills.length} areas
            </span>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-lg bg-canvas dark:bg-night border border-line dark:border-white/[0.06] space-y-2.5"
              >
                <h4 className="text-sm font-semibold text-stone-900 dark:text-snow">{skill.name}</h4>

                {/* Skill Tags */}
                {skill.tags && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {skill.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2 py-0.5 rounded bg-white dark:bg-white/[0.04] text-stone-600 dark:text-mist border border-line dark:border-transparent"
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
        </TabsContent>
        ))}
        </Tabs>

      </div>
    </section>
  );
};
