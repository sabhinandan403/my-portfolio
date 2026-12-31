import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const LINKS = [
  { id: 'architectures', label: 'Results' },
  { id: 'experience', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<{ onOpenResume: () => void }> = ({ onOpenResume }) => {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      const seen = LINKS.map((l) => document.getElementById(l.id)).filter((el) => el && el.getBoundingClientRect().top <= line);
      setActive(seen.at(-1)?.id ?? '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="top">
      <div className="wrap top-row">
        <a href="#hero" className="name">{PORTFOLIO_DATA.personal.name}</a>
        <nav id="menu" aria-label="Main" data-open={open}>
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <div className="top-tools">
          <button type="button" className="btn btn-small" onClick={onOpenResume}>Resume</button>
          <button type="button" className="round" role="switch" aria-checked={theme === 'dark'} aria-label="Night theme" title={theme === 'dark' ? 'Switch to day' : 'Switch to night'} onClick={toggleTheme}>
            {theme === 'dark' ? <Moon /> : <Sun />}
          </button>
          <button type="button" className="round menu-button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
