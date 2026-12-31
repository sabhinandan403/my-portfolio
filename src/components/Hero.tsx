import React from 'react';
import { Machine } from './Machine';

export const Hero: React.FC = () => (
  <section id="hero" className="hero">
    <div className="wrap hero-text">
      <h1>I keep the payments moving and the numbers matching.</h1>
      <div>
        <p>
          I&apos;m a database engineer at Pine Labs. I work on the SQL Server databases behind millions of
          payments a day. Send a few through and try to break it.
        </p>
        <div className="actions">
          <a className="btn" href="#experience">See my work</a>
          <a className="btn btn-paper" href="#contact">Get in touch</a>
        </div>
      </div>
    </div>
    <Machine />
  </section>
);
