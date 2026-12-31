import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/** Made-up answers. The real agent writes its own SQL. */
const QUESTIONS = [
  {
    ask: 'Which city sold the most?',
    sql: 'SELECT city, SUM(amount) AS sales\nFROM orders\nGROUP BY city\nORDER BY sales DESC\nLIMIT 3;',
    rows: [['Pune', 92], ['Jaipur', 71], ['Kochi', 48]] as [string, number][],
  },
  {
    ask: 'How many orders came back?',
    sql: "SELECT COUNT(*) AS returned\nFROM orders\nWHERE status = 'returned';",
    answer: '37 orders were returned.',
  },
  {
    ask: "Delete last year's orders",
    sql: null,
    answer: "I can't do that. I'm only allowed to read data, so anything except a SELECT is refused.",
  },
];

export const Projects: React.FC = () => {
  const [picked, setPicked] = useState(0);
  const q = QUESTIONS[picked];
  const byId = (id: string) => PORTFOLIO_DATA.projects.find((p) => p.id === id)!;
  const agent = byId('ai-data-analyst-agent');
  const others = [
    {
      ...byId('video-multilingual-pipeline'),
      title: 'One video in, many languages out',
      text: 'At Wow Labz I worked on a seven-step pipeline. Kafka passes chunks of video between workers that pull out the audio, transcribe it, and add subtitles and dubbed voices.',
    },
    {
      ...byId('peer-review-graphql'),
      title: 'Peer reviews without the spreadsheet',
      text: 'At Yamaha I built an app that replaced Excel tracking for a team of 30 engineers. Reviewers are notified through RabbitMQ, and managers can see where each review stands.',
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="wrap">
        <div className="agent">
          <div>
            <h2>Ask the data a question.</h2>
            <p className="lead">
              For a freelance client I built an AI agent that turns plain questions into SQL for Snowflake and
              PostgreSQL, draws charts and writes a summary. It fixes its own syntax errors, and it can only read.
            </p>
            <p className="tech">{agent.technologies.join(', ')}</p>
          </div>
          <div className="toy">
            <div className="asks" role="group" aria-label="Pick a question">
              {QUESTIONS.map((item, i) => (
                <button key={item.ask} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{item.ask}</button>
              ))}
            </div>
            <div className="answer" key={picked} aria-live="polite">
              {q.sql ? <pre><code>{q.sql}</code></pre> : <p className="refused">Refused</p>}
              {q.rows?.map(([city, n]) => (
                <div className="row" key={city}><span>{city}</span><i style={{ width: `${n}%` }} /><span>₹{n}k</span></div>
              ))}
              {q.answer && <p>{q.answer}</p>}
            </div>
            <p className="note">A toy version with made-up data.</p>
          </div>
        </div>
        <div className="others">
          {others.map((p) => (
            <article key={p.id}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="tech">{p.technologies.join(', ')}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
