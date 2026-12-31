import React, { useEffect, useRef, useState } from 'react';
import { Sorter, type PaymentKind } from '../lib/sorter';
import { useTheme } from '../context/ThemeContext';

const BUTTONS: { kind: PaymentKind; label: string; className: string }[] = [
  { kind: 'ok', label: 'Send a payment', className: 'key' },
  { kind: 'duplicate', label: 'Send it twice', className: 'key key-pink' },
  { kind: 'wrong', label: 'Get the amount wrong', className: 'key key-teal' },
];

export const Machine: React.FC = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const sorter = useRef<Sorter | null>(null);
  const [message, setMessage] = useState('A toy version of the job, with made-up payments. Press a button.');
  const { theme } = useTheme();

  useEffect(() => {
    const el = canvas.current!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const machine = new Sorter(el, setMessage, calm);
    sorter.current = machine;

    let request = 0;
    let last = 0;
    let visible = true;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Off screen, or finished with reduced motion: nothing to draw.
      if (visible) machine.frame(calm && !machine.busy ? 0 : dt);
      request = requestAnimationFrame(loop);
    };
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    watcher.observe(el);
    // The rupee sign lives in a separate font file that only loads when asked for.
    document.fonts.load("800 20px 'Anek Latin Variable'", 'A₹').finally(() => {
      last = performance.now();
      request = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(request);
      watcher.disconnect();
    };
  }, []);

  useEffect(() => sorter.current?.readColours(), [theme]);

  return (
    <div>
      <canvas
        ref={canvas}
        className="rig"
        role="img"
        aria-label="A sorting machine. Payments roll along a belt, get checked and matched, then drop into a settled tray. Problem payments fall into a held tray."
      />
      <div className="panel wrap">
        <div className="keys">
          {BUTTONS.map((b) => (
            <button key={b.kind} type="button" className={b.className} onClick={() => sorter.current?.send(b.kind)}>{b.label}</button>
          ))}
        </div>
        <p className="say" aria-live="polite">{message}</p>
      </div>
    </div>
  );
};
