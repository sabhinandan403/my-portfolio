import React, { useCallback, useEffect, useRef, useState } from 'react';

const SLOW = 7000;
const FAST = 50;

const CASES = [
  {
    title: 'Snowflake loads that run themselves',
    before: 'Data came from separate sources and was loaded by hand, with recurring failures.',
    change: 'Snowflake stages, streams and tasks bring in only what changed. dbt models shape it in layers.',
    after: 'Reporting tables refresh on a schedule, and I tuned the recurring jobs using query profiles.',
  },
  {
    title: 'Router checks nobody has to do by hand',
    before: 'Engineers worked out Wi-Fi uptime one router at a time.',
    change: 'PySpark jobs on Databricks process 10,000+ device readings a day and calculate it.',
    after: 'Managers at 50+ sites pull their own Excel reports, and teams watch live Power BI dashboards.',
  },
];

export const Results: React.FC = () => {
  const slowBar = useRef<HTMLElement>(null);
  const fastBar = useRef<HTMLElement>(null);
  const race = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const running = elapsed !== null && elapsed < SLOW;

  const run = useCallback(() => {
    cancelAnimationFrame(timer.current);
    const fill = (el: HTMLElement | null, duration: number) => {
      el?.getAnimations().forEach((a) => a.cancel());
      el?.animate([{ transform: 'translateX(-100%)' }, { transform: 'none' }], { duration, easing: 'linear', fill: 'forwards' });
    };
    fill(slowBar.current, SLOW);
    fill(fastBar.current, FAST);
    const start = performance.now();
    const tick = () => {
      const t = Math.min(SLOW, performance.now() - start);
      setElapsed(t);
      if (t < SLOW) timer.current = requestAnimationFrame(tick);
    };
    tick();
  }, []);

  // Runs once by itself when it scrolls into view.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        watcher.disconnect();
        run();
      }
    }, { threshold: 0.9 });
    watcher.observe(race.current!);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(timer.current);
    };
  }, [run]);

  return (
    <section id="architectures">
      <div className="race">
        <div className="wrap">
          <h2>Seven seconds is longer than it sounds.</h2>
          <p className="lead">
            At Vantiva I moved busy APIs from direct database reads to a Kafka-fed in-memory cache, with the
            database as a fallback. Responses went from about 7 seconds to 40 to 50 milliseconds.
          </p>
          <div className="lanes" ref={race}>
            <div className="lane"><span>Before</span><span className="bar"><i ref={slowBar} /></span><span className="time">{((elapsed ?? SLOW) / 1000).toFixed(1)} s</span></div>
            <div className="lane lane-fast"><span>After</span><span className="bar"><i ref={fastBar} /></span><span className="time">50 ms</span></div>
          </div>
          <button type="button" className="btn" onClick={run} disabled={running}>{running ? 'Still waiting...' : elapsed === null ? 'Run both' : 'Run it again'}</button>
        </div>
      </div>
      <div className="cases">
        <div className="wrap">
          {CASES.map((c) => (
            <article key={c.title}>
              <h3>{c.title}</h3>
              <dl>
                <div><dt>Before</dt><dd>{c.before}</dd></div>
                <div><dt>What I built</dt><dd>{c.change}</dd></div>
                <div><dt>Now</dt><dd>{c.after}</dd></div>
              </dl>
            </article>
          ))}
          <p className="note">Both built at Vantiva.</p>
        </div>
      </div>
    </section>
  );
};
