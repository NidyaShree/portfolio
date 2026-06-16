import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Brain, Cpu, Database, Network, GitMerge, FileCode } from 'lucide-react';

const Achievements = () => {
  const milestones = [
    {
      title: 'TCS CodeVita',
      subtitle: 'Global Competitive Coding',
      detail: 'Qualified and ranked in the prestigious global coding contest, showcasing proficiency in complex algorithmic problems and optimized execution constraints.',
      tag: 'Competitive Programming',
      icon: <FileCode size={20} />,
      color: 'var(--color-electric-blue)',
    },
    {
      title: 'Hackathon 360 3.0',
      subtitle: 'Rapid Prototype Engineering',
      detail: 'Collaborated in building an end-to-end intelligent assistant for community resource allocation during intense time constraints, utilizing state management pipelines.',
      tag: 'Hackathon Milestone',
      icon: <Award size={20} />,
      color: 'var(--color-cyan)',
    },
  ];

  const exploring = [
    { name: 'Machine Learning', desc: 'Predictive Modeling & Stats', icon: <Brain size={16} />, level: '80%' },
    { name: 'AI Agents', desc: 'Autonomous Reasoning Orchestration', icon: <Cpu size={16} />, level: '70%' },
    { name: 'RAG (Retrieval-Augmented)', desc: 'Knowledge Base & Vector DBs', icon: <Database size={16} />, level: '75%' },
    { name: 'EDA (Data Analysis)', desc: 'Hypothesis Validation', icon: <Network size={16} />, level: '85%' },
    { name: 'Modern Architecture', desc: 'Microservices & Event Streams', icon: <GitMerge size={16} />, level: '65%' },
  ];

  return (
    <section id="achievements" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-subtitle">Roadmap</span>
          <h2 className="section-title">Continuous Learning</h2>
        </div>

        {/* Learning layout */}
        <div className="achievements-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }}>
          
          {/* Left: Competition & Hackathon Milestones */}
          <div>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={22} style={{ color: 'var(--color-electric-blue)' }} />
              Milestones & Achievements
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {milestones.map((m, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card"
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = m.color;
                    e.currentTarget.style.boxShadow = `0 10px 15px -3px rgba(120, 113, 108, 0.06)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
                  }}
                >
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        color: m.color,
                        flexShrink: 0,
                      }}
                    >
                      {m.icon}
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: m.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {m.tag}
                      </span>
                      <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: '0.15rem 0 0.4rem 0' }}>{m.title}</h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{m.detail}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Currently Exploring Skills */}
          <div>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Compass size={22} style={{ color: 'var(--color-purple)' }} />
              Currently Exploring
            </h3>

            <div
              className="glass-card"
              style={{
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02)',
              }}
            >
              {exploring.map((exp, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--color-electric-blue)' }}>{exp.icon}</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{exp.name}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{exp.desc}</span>
                  </div>

                  {/* Exploration level bar */}
                  <div style={{ width: '100%', height: '4px', background: 'var(--bg-secondary)', borderRadius: '2px', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: exp.level }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: idx * 0.08 }}
                      style={{
                        height: '100%',
                        background: 'var(--color-electric-blue)',
                        borderRadius: '2px',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .achievements-grid {
          grid-template-columns: 1fr !important;
        }
        @media (min-width: 992px) {
          .achievements-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Achievements;
