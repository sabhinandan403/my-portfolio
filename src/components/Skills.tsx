import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const { skillCategories, certifications, education } = PORTFOLIO_DATA;
  return (
    <section id="skills" className="skills">
      <div className="wrap">
        <h2>What I work with</h2>
        {skillCategories.map((group) => (
          <div className="skill-row" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((s) => (
                <li key={s.name}><strong>{s.name}</strong>{s.tags && <span>{s.tags.join(', ')}</span>}</li>
              ))}
            </ul>
          </div>
        ))}
        <div id="credentials" className="credentials">
          <h2>Certificates and degree</h2>
          <ul>
            {certifications.map((c) => <li key={c.name}><strong>{c.name}</strong><span>{c.issuer}</span></li>)}
            <li><strong>{education.degree}</strong><span>{education.institution}, {education.duration}. GPA {education.gpa}</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
};
