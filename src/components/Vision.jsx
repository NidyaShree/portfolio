import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Eye, Terminal, Network, Activity } from 'lucide-react';

const Vision = () => {
  const focusAreas = [
    {
      title: 'Artificial Intelligence',
      desc: 'Developing reasoning engines, neural representation nets, and automated cognitive agents.',
      icon: <Brain size={20} />,
      color: 'var(--color-electric-blue)',
    },
    {
      title: 'Machine Learning',
      desc: 'Designing statistical learning pathways, clustering models, and regression pipelines.',
      icon: <Activity size={20} />,
      color: 'var(--color-cyan)',
    },
    {
      title: 'AI Agents',
      desc: 'Orchestrating autonomous decision routines, tool call bindings, and execution handlers.',
      icon: <Cpu size={20} />,
      color: 'var(--color-purple)',
    },
    {
      title: 'Full-Stack Engineering',
      desc: 'Constructing robust client frameworks, database schema topologies, and API routing grids.',
      icon: <Terminal size={20} />,
      color: 'var(--color-magenta)',
    },
    {
      title: 'Intelligent Transit',
      desc: 'Modeling scheduling automation and traffic flow routing optimization algorithms.',
      icon: <Network size={20} />,
      color: 'var(--color-electric-blue)',
    },
    {
      title: 'Product Development',
      desc: 'Refining interface usability design systems, user flows, and product lifecycles.',
      icon: <Eye size={20} />,
      color: 'var(--color-cyan)',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <section id="vision" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-subtitle">Aspiration</span>
          <h2 className="section-title">Future Vision</h2>
        </div>

        {/* Global statement card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card"
          style={{
            maxWidth: '800px',
            margin: '0 auto 4rem auto',
            textAlign: 'center',
            padding: '2.5rem',
            background: '#ffffff',
            borderColor: 'var(--border-color)',
            boxShadow: '0 4px 15px rgba(120, 113, 108, 0.02)',
          }}
        >
          <p style={{ fontSize: '1.2rem', color: 'var(--text-primary)', lineHeight: '1.7', fontWeight: 500 }}>
            "To become a software engineer capable of building intelligent, scalable, and impactful solutions that improve people's lives through technology."
          </p>
        </motion.div>

        {/* Focus grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '2rem',
          }}
        >
          {focusAreas.map((area, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                padding: '2rem',
                height: '100%',
                position: 'relative',
                background: '#ffffff',
                borderColor: 'var(--border-color)',
                boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = area.color;
                e.currentTarget.style.boxShadow = `0 12px 20px -8px rgba(120, 113, 108, 0.06)`;
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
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
                    color: area.color,
                  }}
                >
                  {area.icon}
                </div>
                
                {/* Tech Glyph Decorator */}
                <div
                  style={{
                    fontSize: '0.65rem',
                    fontFamily: 'monospace',
                    color: 'var(--text-muted)',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-secondary)',
                  }}
                >
                  FCS // {idx.toString().padStart(2, '0')}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {area.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  {area.desc}
                </p>
              </div>

              {/* Futuristic diagnostic line indicators */}
              <div style={{ display: 'flex', gap: '3px', marginTop: 'auto', paddingTop: '1rem' }}>
                <div style={{ width: '12px', height: '2px', background: area.color, opacity: 0.8 }} />
                <div style={{ width: '4px', height: '2px', background: area.color, opacity: 0.5 }} />
                <div style={{ width: '4px', height: '2px', background: area.color, opacity: 0.3 }} />
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Vision;
