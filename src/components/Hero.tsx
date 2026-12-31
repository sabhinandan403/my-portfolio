import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FileText, ArrowRight, ArrowUpRight, ShieldCheck, Mail } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section className="relative pt-24 pb-10 md:pt-36 md:pb-24 ambient-glow">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Status Pill & Accreditation Tag */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/10 dark:bg-ok/10 border border-emerald-600/20 dark:border-ok/25 text-xs font-mono text-emerald-800 dark:text-ok">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-ok animate-pulse" />
            <span>Database Engineer at Pine Labs</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-night-surface border border-line dark:border-white/[0.08] text-xs font-mono text-stone-600 dark:text-mist dark:shadow-none">
            <ShieldCheck className="w-3.5 h-3.5 text-accent-ink" />
            <span>Databricks Certified Professional</span>
          </div>
        </div>

        {/* Editorial Headline */}
        <div className="space-y-6 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 dark:text-snow leading-[1.08] sm:leading-none">
            Database &amp; Data Engineer.{' '}
            <span className="block mt-3 text-2xl sm:text-4xl lg:text-5xl leading-tight text-stone-500 dark:text-mist font-normal">
              I keep payment data fast, correct and explainable.
            </span>
          </h1>

          {/* Simple, Non-Tech Friendly & Impactful Copy */}
          <p className="text-base sm:text-lg text-stone-600 dark:text-mist max-w-2xl leading-relaxed sm:leading-7 font-normal">
            I'm Abhinandan. I work on the SQL Server databases behind payments and settlements at Pine Labs. Before that, I built Snowflake, dbt and Databricks pipelines at Vantiva, and a freelance <span className="text-accent-ink font-medium">AI agent</span> that turns questions into SQL.
          </p>

          {/* Rapid Links Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <Button onClick={onOpenResume} variant="accent" size="lg" className="font-mono text-xs font-semibold">
              <FileText className="size-3.5" />
              Resume
              <ArrowUpRight className="size-3" />
            </Button>

            <Button asChild size="lg" className="font-mono text-xs">
              <a href="#experience">
                See my work
                <ArrowRight className="size-3" />
              </a>
            </Button>

            <div className="flex items-center gap-3 pl-3 border-l border-line dark:border-white/[0.08]">
              <Button asChild size="icon-lg">
                <a
                  href={PORTFOLIO_DATA.personal.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <GithubIcon className="size-4" />
                </a>
              </Button>

              <Button asChild size="icon-lg">
                <a
                  href={PORTFOLIO_DATA.personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="size-4" />
                </a>
              </Button>

              <Button asChild size="icon-lg">
                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                  title="Send Email"
                  aria-label="Send Email"
                >
                  <Mail className="size-4" />
                </a>
              </Button>
            </div>
          </div>

        </div>

        {/* Minimalist Metrics Strip */}
        <div className="mt-10 sm:mt-16 pt-8 border-t border-line dark:border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.metrics.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 dark:text-snow tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs font-medium text-stone-700 dark:text-mist">
                {metric.label}
              </div>
              <div className="text-xs font-mono text-stone-500 dark:text-dim">
                {metric.subtext}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
