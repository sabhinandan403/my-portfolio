import React, { useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { X, ExternalLink, FileText, CheckCircle, Mail, Printer, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-xs">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog */}
      <div role="dialog" aria-modal="true" aria-label="Resume" className="relative w-full max-w-3xl max-h-[90vh] bg-white dark:bg-night-surface border border-line dark:border-white/[0.12] rounded-xl shadow-2xl flex flex-col z-10 overflow-hidden text-stone-800 dark:text-snow">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-line dark:border-white/[0.08] bg-canvas dark:bg-night">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-accent/10 border border-accent/25 text-accent-ink">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-snow text-sm sm:text-base">
                Abhinandan Kumar — Resume
              </h3>
              <p className="text-sm text-stone-500 dark:text-mist font-mono">
                {PORTFOLIO_DATA.personal.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              download="Abhinandan_Kumar_Resume.pdf"
              className="px-3 py-1.5 rounded-lg bg-accent hover:bg-accent-hover text-white dark:text-snow transition-colors text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer"
              title="Download PDF Resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={handlePrint}
              className="p-1.5 rounded-lg bg-white dark:bg-white/[0.04] hover:bg-stone-200 dark:hover:bg-white/[0.08] text-stone-600 dark:text-mist hover:text-stone-900 dark:hover:text-snow border border-line dark:border-white/[0.08] transition-colors cursor-pointer dark:shadow-none"
              title="Print"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white dark:bg-white/[0.04] hover:bg-red-50 dark:hover:bg-red-500/20 hover:text-red-600 dark:hover:text-red-400 text-stone-600 dark:text-mist border border-line dark:border-white/[0.08] transition-colors cursor-pointer dark:shadow-none"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Resume Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-1.5 border-b border-line dark:border-white/[0.08] pb-5">
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-snow tracking-tight">
              {PORTFOLIO_DATA.personal.name}
            </h1>
            <div className="text-accent-ink font-mono text-xs font-semibold">
              {PORTFOLIO_DATA.personal.title}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-stone-500 dark:text-mist font-mono pt-1">
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-accent-ink" />
                {PORTFOLIO_DATA.personal.email}
              </span>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-accent-ink text-stone-700 dark:text-mist underline underline-offset-2"
              >
                <LinkedinIcon className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                LinkedIn
              </a>
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-accent-ink text-stone-700 dark:text-mist underline underline-offset-2"
              >
                <GithubIcon className="w-3 h-3 text-stone-700 dark:text-mist" />
                GitHub
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-accent-ink font-semibold border-b border-line dark:border-white/[0.06] pb-1">
              Professional Summary
            </h4>
            <p className="text-sm text-stone-600 dark:text-mist leading-relaxed">
              {PORTFOLIO_DATA.personal.summary}
            </p>
          </div>

          {/* Skills & Technologies */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-accent-ink font-semibold border-b border-line dark:border-white/[0.06] pb-1">
              Skills &amp; Technologies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-canvas dark:bg-night border border-line dark:border-white/[0.06]">
                <span className="text-stone-500 dark:text-dim font-mono">Data Platforms: </span>
                <span className="text-stone-800 dark:text-snow">Snowflake, MS SQL Server, PostgreSQL, Databricks, Delta Lake</span>
              </div>
              <div className="p-2.5 rounded-lg bg-canvas dark:bg-night border border-line dark:border-white/[0.06]">
                <span className="text-stone-500 dark:text-dim font-mono">Snowflake &amp; SQL: </span>
                <span className="text-stone-800 dark:text-snow">Stages, COPY INTO, Streams, Tasks, Query Profiling, T-SQL, Stored Procs</span>
              </div>
              <div className="p-2.5 rounded-lg bg-canvas dark:bg-night border border-line dark:border-white/[0.06]">
                <span className="text-stone-500 dark:text-dim font-mono">Data Engineering: </span>
                <span className="text-stone-800 dark:text-snow">dbt, PySpark, Incremental Processing, Dimensional Modeling, Fact &amp; Dimension Tables</span>
              </div>
              <div className="p-2.5 rounded-lg bg-canvas dark:bg-night border border-line dark:border-white/[0.06]">
                <span className="text-stone-500 dark:text-dim font-mono">Cloud &amp; Analytics: </span>
                <span className="text-stone-800 dark:text-snow">AWS S3, AWS Lambda, Kafka, RabbitMQ, Power BI, Databricks Unity Catalog</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-accent-ink font-semibold border-b border-line dark:border-white/[0.06] pb-1">
              Work Experience
            </h4>

            {PORTFOLIO_DATA.experiences.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-stone-900 dark:text-snow">{exp.company}</span>
                    <span className="text-stone-500 dark:text-mist"> | {exp.role}</span>
                  </div>
                  <span className="font-mono text-accent-ink text-xs">{exp.period}</span>
                </div>
                <div className="text-xs font-mono text-stone-500 dark:text-dim">
                  Focus: <span className="text-stone-800 dark:text-snow font-medium">{exp.projectGroup}</span>
                </div>
                <ul className="space-y-1 pl-4 list-disc text-sm text-stone-600 dark:text-mist leading-relaxed marker:text-accent-ink">
                  {exp.highlights.map((item, iIdx) => (
                    <li key={iIdx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications & Education */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="space-y-1.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-accent-ink font-semibold border-b border-line dark:border-white/[0.06] pb-1">
                Certifications
              </h4>
              <ul className="space-y-1 pl-4 list-disc text-sm text-stone-600 dark:text-mist marker:text-accent-ink">
                {PORTFOLIO_DATA.certifications.map((c, cIdx) => (
                  <li key={cIdx}>
                    <span className="font-medium text-stone-900 dark:text-snow">{c.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-accent-ink font-semibold border-b border-line dark:border-white/[0.06] pb-1">
                Education
              </h4>
              <div className="text-xs space-y-0.5">
                <div className="font-medium text-stone-900 dark:text-snow">{PORTFOLIO_DATA.education.degree}</div>
                <div className="text-stone-500 dark:text-mist font-mono">{PORTFOLIO_DATA.education.institution} ({PORTFOLIO_DATA.education.duration})</div>
                <div className="text-accent-ink font-mono text-xs">GPA: {PORTFOLIO_DATA.education.gpa}</div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-line dark:border-white/[0.08] bg-canvas dark:bg-night flex items-center justify-between">
          <div className="text-xs text-stone-500 dark:text-dim font-mono flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-700 dark:text-ok" />
            <span>One-page PDF available</span>
          </div>

          <a
            href={PORTFOLIO_DATA.personal.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-lg bg-accent hover:bg-accent-hover text-white dark:text-snow font-semibold text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open PDF Document</span>
          </a>
        </div>

      </div>
    </div>
  );
};
