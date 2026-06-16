import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Send, Layers, Code, Brain, Database, Cpu, Terminal } from 'lucide-react';
import { Github } from './Icons';

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = [
    'Building Scalable Applications',
    'Exploring Artificial Intelligence',
    'Solving Real-World Problems',
    'Creating Technology For Impact'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const techStack = [
    { name: 'TypeScript', icon: <Code size={14} />, color: '#007ACC' },
    { name: 'React', icon: <Layers size={14} />, color: '#008ad7' },
    { name: 'Node.js', icon: <Terminal size={14} />, color: '#339933' },
    { name: 'Python', icon: <Brain size={14} />, color: '#306998' },
    { name: 'PostgreSQL', icon: <Database size={14} />, color: '#336791' },
    { name: 'AI Agents', icon: <Cpu size={14} />, color: 'var(--color-electric-blue)' },
  ];

  // Helper component for the traditional South Indian Kolam Corner Bracket
  const KolamCorner = ({ style }) => (
    <div 
      className="kolam-decorator"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        zIndex: 1,
        width: '70px',
        height: '70px',
        ...style
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 80 80">
        {/* Horizontal Wavy Line with dots */}
        <path d="M 0,5 Q 5,1 10,5 T 20,5 T 30,5 T 40,5 T 50,5 T 60,5 T 70,5 T 80,5" fill="none" stroke="rgba(194, 65, 12, 0.15)" strokeWidth="0.6" />
        <circle cx="10" cy="2.5" r="0.7" fill="rgba(194, 65, 12, 0.25)" />
        <circle cx="30" cy="2.5" r="0.7" fill="rgba(194, 65, 12, 0.25)" />
        <circle cx="50" cy="2.5" r="0.7" fill="rgba(194, 65, 12, 0.25)" />
        <circle cx="70" cy="2.5" r="0.7" fill="rgba(194, 65, 12, 0.25)" />

        {/* Vertical Wavy Line with dots */}
        <path d="M 5,0 Q 1,5 5,10 T 5,20 T 5,30 T 5,40 T 5,50 T 5,60 T 5,70 T 5,80" fill="none" stroke="rgba(194, 65, 12, 0.15)" strokeWidth="0.6" />
        <circle cx="2.5" cy="10" r="0.7" fill="rgba(194, 65, 12, 0.25)" />
        <circle cx="2.5" cy="30" r="0.7" fill="rgba(194, 65, 12, 0.25)" />
        <circle cx="2.5" cy="50" r="0.7" fill="rgba(194, 65, 12, 0.25)" />
        <circle cx="2.5" cy="70" r="0.7" fill="rgba(194, 65, 12, 0.25)" />

        {/* Sikku Kolam 5-dot outer loop motif */}
        <path 
          d="M 35,11 C 32,11 29,17 29,23 C 29,29 23,29 17,29 C 11,29 11,32 11,35 C 11,38 17,41 23,41 C 29,41 29,47 29,53 C 29,59 32,59 35,59 C 38,59 41,53 41,47 C 41,41 47,41 53,41 C 59,41 59,38 59,35 C 59,32 53,29 47,29 C 41,29 41,23 41,17 C 41,11 38,11 35,11 Z" 
          fill="none" 
          stroke="rgba(194, 65, 12, 0.25)" 
          strokeWidth="0.7" 
        />
        
        {/* Sikku Kolam center loop motif */}
        <path 
          d="M 35,27.8 C 32,27.8 30.2,30.2 27.8,35 C 30.2,39.8 32,42.2 35,42.2 C 38,42.2 39.8,39.8 42.2,35 C 39.8,30.2 38,27.8 35,27.8 Z" 
          fill="none" 
          stroke="rgba(194, 65, 12, 0.2)" 
          strokeWidth="0.7" 
        />

        {/* Kolam dots */}
        <circle cx="35" cy="23" r="0.8" fill="#fbf9f6" stroke="rgba(194, 65, 12, 0.4)" strokeWidth="0.5" />
        <circle cx="35" cy="47" r="0.8" fill="#fbf9f6" stroke="rgba(194, 65, 12, 0.4)" strokeWidth="0.5" />
        <circle cx="23" cy="35" r="0.8" fill="#fbf9f6" stroke="rgba(194, 65, 12, 0.4)" strokeWidth="0.5" />
        <circle cx="47" cy="35" r="0.8" fill="#fbf9f6" stroke="rgba(194, 65, 12, 0.4)" strokeWidth="0.5" />

        {/* Marigold Flower (genda phool) details at center and tips */}
        {/* Center Flower */}
        <circle cx="35" cy="35" r="2.2" fill="#c2410c" />
        <circle cx="35" cy="35" r="1.5" fill="#ea580c" />
        <circle cx="35" cy="35" r="0.7" fill="#facc15" />

        {/* Top Flower */}
        <circle cx="35" cy="11" r="1.8" fill="#c2410c" />
        <circle cx="35" cy="11" r="1.2" fill="#ea580c" />
        <circle cx="35" cy="11" r="0.5" fill="#facc15" />

        {/* Bottom Flower */}
        <circle cx="35" cy="59" r="1.8" fill="#c2410c" />
        <circle cx="35" cy="59" r="1.2" fill="#ea580c" />
        <circle cx="35" cy="59" r="0.5" fill="#facc15" />

        {/* Left Flower */}
        <circle cx="11" cy="35" r="1.8" fill="#c2410c" />
        <circle cx="11" cy="35" r="1.2" fill="#ea580c" />
        <circle cx="11" cy="35" r="0.5" fill="#facc15" />

        {/* Right Flower */}
        <circle cx="59" cy="35" r="1.8" fill="#c2410c" />
        <circle cx="59" cy="35" r="1.2" fill="#ea580c" />
        <circle cx="59" cy="35" r="0.5" fill="#facc15" />
      </svg>
    </div>
  );

  return (
    <section
      id="hero"
      style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
        backgroundColor: 'transparent',
      }}
    >
      {/* Kolam Corner Brackets */}
      <KolamCorner style={{ top: '16px', left: '16px' }} />
      <KolamCorner style={{ top: '16px', right: '16px', transform: 'scaleX(-1)' }} />
      <KolamCorner style={{ bottom: '16px', left: '16px', transform: 'scaleY(-1)' }} />
      <KolamCorner style={{ bottom: '16px', right: '16px', transform: 'scale(-1)' }} />

      {/* Background radial soft light gradient */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60vw',
          height: '60vw',
          background: 'radial-gradient(circle, rgba(194, 65, 12, 0.03) 0%, rgba(133, 77, 14, 0.02) 50%, transparent 100%)',
          filter: 'blur(100px)',
          zIndex: -1,
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          {/* Tag badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ marginBottom: '1.25rem', display: 'inline-block' }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.875rem',
                borderRadius: '9999px',
                background: 'rgba(194, 65, 12, 0.06)',
                border: '1px solid rgba(194, 65, 12, 0.15)',
                color: 'var(--color-electric-blue)',
                fontSize: '0.75rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-electric-blue)', display: 'inline-block' }} />
              Open For Internships
            </div>
          </motion.div>

          {/* Hero Name Title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
            style={{
              fontSize: 'clamp(2.75rem, 7vw, 4.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: '1rem',
              letterSpacing: '-0.03em',
              background: 'linear-gradient(to bottom, var(--text-primary) 30%, var(--text-secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            T. Nidyashree
          </motion.h1>

          {/* Rotating Specialties */}
          <div style={{ height: '36px', marginBottom: '1.25rem', position: 'relative', overflow: 'hidden' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={titleIndex}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{
                  fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
                  fontWeight: 500,
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-electric-blue)',
                  letterSpacing: '-0.01em',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <span>{titles[titleIndex]}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Subtitles / Student details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1.75rem',
              color: 'var(--text-muted)',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            <span>Full-Stack Developer</span>
            <span>•</span>
            <span>AI Enthusiast</span>
            <span>•</span>
            <span>Computer Science Student</span>
          </motion.div>

          {/* Short Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            style={{
              fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              margin: '0 auto 2.25rem auto',
              lineHeight: 1.6,
            }}
          >
            Passionate about developing end-to-end software solutions and exploring emerging AI technologies to create meaningful impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
              marginBottom: '3.5rem',
            }}
          >
            <button onClick={() => handleScrollTo('projects')} className="btn-primary">
              View Projects
              <ArrowRight size={16} />
            </button>
            <button onClick={() => handleScrollTo('contact')} className="btn-secondary">
              Contact Me
              <Send size={14} style={{ color: 'var(--color-electric-blue)' }} />
            </button>
            <a
              href="https://github.com/NidyaShree"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ gap: '0.5rem' }}
            >
              <Github size={16} />
              GitHub
            </a>
          </motion.div>

          {/* Structured Tech Stack Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              gap: '0.75rem',
              alignItems: 'center',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              padding: '1rem 1.75rem',
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.01)',
            }}
          >
            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, color: 'var(--text-muted)' }}>
              Core Tech Stack
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
              {techStack.map((tech, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    background: '#ffffff',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ color: tech.color, display: 'flex', alignItems: 'center' }}>{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .kolam-decorator {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
