import React from 'react';
import { ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const SHOWN = 2;

export const Work: React.FC = () => (
  <section id="experience" className="work">
    <div className="wrap">
      <h2>Where I&apos;ve worked</h2>
      {PORTFOLIO_DATA.experiences.map((job) => {
        const rest = job.highlights.slice(SHOWN);
        return (
          <article key={job.id} className="job">
            <header>
              <h3>{job.company}</h3>
              <p>{job.role.replace(' | ', ', ')}</p>
              <p>{job.period}</p>
            </header>
            <div>
              <ul>{job.highlights.slice(0, SHOWN).map((h) => <li key={h}>{h}</li>)}</ul>
              {rest.length > 0 && (
                <details>
                  <summary><ChevronDown aria-hidden="true" />{rest.length} more from {job.company}</summary>
                  <ul>{rest.map((h) => <li key={h}>{h}</li>)}</ul>
                </details>
              )}
              <p className="tech">{job.technologies.join(', ')}</p>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);
