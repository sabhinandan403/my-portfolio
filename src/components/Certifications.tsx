import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Award, GraduationCap, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Certifications: React.FC = () => {
  return (
    <section id="credentials" className="py-12 sm:py-20 relative border-y border-line dark:border-white/[0.08]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-accent-ink uppercase tracking-wider">
            Credentials
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-snow tracking-tight">
            Certifications &amp; Education
          </h2>
          <p className="text-stone-600 dark:text-mist text-sm max-w-2xl">
            Industry accreditations from Databricks, McKinsey &amp; Company, and formal Computer Science degree.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Certification 1: Databricks Certified */}
          <div className="editorial-card rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent-ink">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900 dark:text-snow">
                {PORTFOLIO_DATA.certifications[0].name}
              </h3>
              <p className="text-sm font-mono text-accent-ink">
                {PORTFOLIO_DATA.certifications[0].issuer} &bull; {PORTFOLIO_DATA.certifications[0].date}
              </p>
              <p className="max-sm:hidden text-sm text-stone-600 dark:text-mist leading-relaxed">
                Advanced certification demonstrating mastery of Apache Spark, Delta Lake architecture, production ETL, and Databricks data engineering workflows.
              </p>
            </div>
            <div className="max-sm:hidden pt-3 border-t border-line dark:border-white/[0.06] text-xs font-mono text-stone-500 dark:text-dim flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-ok" />
              <span>Professional certification</span>
            </div>
          </div>

          {/* Certification 2: McKinsey Forward */}
          <div className="editorial-card rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 flex items-center justify-center text-blue-700 dark:text-blue-400">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900 dark:text-snow">
                {PORTFOLIO_DATA.certifications[1].name}
              </h3>
              <p className="text-sm font-mono text-blue-700 dark:text-blue-400">
                {PORTFOLIO_DATA.certifications[1].issuer} &bull; {PORTFOLIO_DATA.certifications[1].date}
              </p>
              <p className="max-sm:hidden text-sm text-stone-600 dark:text-mist leading-relaxed">
                Competitive leadership and problem-solving development program covering structured business thinking, adaptive communication, and strategic project management.
              </p>
            </div>
            <div className="max-sm:hidden pt-3 border-t border-line dark:border-white/[0.06] text-xs font-mono text-stone-500 dark:text-dim flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-ok" />
              <span>Leadership &amp; Strategy</span>
            </div>
          </div>

          {/* Education: B.Tech CSE */}
          <div className="editorial-card rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-200 dark:border-purple-500/25 flex items-center justify-center text-purple-700 dark:text-purple-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900 dark:text-snow">
                {PORTFOLIO_DATA.education.degree}
              </h3>
              <p className="text-sm font-mono text-purple-700 dark:text-purple-400">
                {PORTFOLIO_DATA.education.institution} &bull; {PORTFOLIO_DATA.education.duration}
              </p>
              <p className="text-sm text-stone-600 dark:text-mist leading-relaxed">
                Graduated with a GPA of <span className="text-stone-900 dark:text-snow font-semibold">{PORTFOLIO_DATA.education.gpa}</span>.<span className="max-sm:hidden"> Focused on distributed computing, database management systems, data structures, and software architecture.</span>
              </p>
            </div>
            <div className="max-sm:hidden pt-3 border-t border-line dark:border-white/[0.06] text-xs font-mono text-stone-500 dark:text-dim flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-ok" />
              <span>Bachelor of Technology</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
