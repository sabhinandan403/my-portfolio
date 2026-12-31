import React from 'react';
import { ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PREVIOUS_VERSION, RELEASES } from '../data/changelog';

export const Footer: React.FC = () => {
  const current = RELEASES[0];
  return (
    <footer className="foot">
      <div className="wrap">
        <details id="whats-new">
          <summary><span><strong>{current.version}</strong>, updated {current.date}. What&apos;s new</span><ChevronDown aria-hidden="true" /></summary>
          <ol>
            {RELEASES.map((r) => (
              <li key={r.version}>
                <strong>{r.version}, {r.date}</strong>
                <ul>{r.changes.map((c) => <li key={c}>{c}</li>)}</ul>
              </li>
            ))}
          </ol>
        </details>
        <a href={PREVIOUS_VERSION.href}>View the older {PREVIOUS_VERSION.label} design</a>
        <span>&copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}</span>
      </div>
    </footer>
  );
};
