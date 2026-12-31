import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Results } from './components/Results';
import { Work } from './components/Work';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { LisaChatWidget } from './components/LisaChatWidget';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const openResume = () => setIsResumeOpen(true);

  return (
    <ThemeProvider>
      <Header onOpenResume={openResume} />
      <main>
        <Hero />
        <Results />
        <Work />
        <Projects />
        <Skills />
        <Contact onOpenResume={openResume} />
      </main>
      <Footer />
      <LisaChatWidget />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </ThemeProvider>
  );
}
