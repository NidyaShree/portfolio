import React, { useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import GitHubShowcase from './components/GitHubShowcase';
import Vision from './components/Vision';
import Contact from './components/Contact';

function App() {
  // Real-time mouse coordinate tracker for premium background card highlights
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.glass-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Interactive Background */}
      <ParticleBackground />

      {/* Navigation Layer */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        
        <div className="section-separator" />
        <About />

        <div className="section-separator" />
        <Skills />

        <div className="section-separator" />
        <Experience />

        <div className="section-separator" />
        <Projects />

        <div className="section-separator" />
        <Achievements />

        <div className="section-separator" />
        <GitHubShowcase />

        <div className="section-separator" />
        <Vision />

        <div className="section-separator" />
        <Contact />
      </main>

      <style>{`
        .section-separator {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05) 50%, transparent);
          width: 80%;
          margin: 0 auto;
        }
      `}</style>
    </>
  );
}

export default App;
