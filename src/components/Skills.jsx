import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench, BrainCircuit } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 size={20} />,
      color: 'var(--color-electric-blue)',
      skills: ['JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'SQL'],
    },
    {
      title: 'Frontend Development',
      icon: <Layout size={20} />,
      color: 'var(--color-cyan)',
      skills: ['React.js', 'HTML5', 'CSS3'],
    },
    {
      title: 'Backend Engineering',
      icon: <Server size={20} />,
      color: 'var(--color-purple)',
      skills: ['Node.js', 'Express.js'],
    },
    {
      title: 'Database Systems',
      icon: <Database size={20} />,
      color: 'var(--color-electric-blue)',
      skills: ['PostgreSQL'],
    },
    {
      title: 'Developer Tools',
      icon: <Wrench size={20} />,
      color: 'var(--text-secondary)',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
    {
      title: 'Core Competencies',
      icon: <BrainCircuit size={20} />,
      color: 'var(--color-magenta)',
      skills: [
        'Data Structures & Algorithms',
        'REST APIs',
        'Database Design',
        'Machine Learning Fundamentals',
        'EDA',
        'Full-Stack Development',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
  };

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-subtitle">Expertise</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem',
          }}
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                height: '100%',
                background: '#ffffff',
                borderColor: 'var(--border-color)',
                boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02), 0 2px 4px -2px rgba(120, 113, 108, 0.02)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = category.color;
                e.currentTarget.style.boxShadow = `0 12px 20px -8px rgba(120, 113, 108, 0.06)`;
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02), 0 2px 4px -2px rgba(120, 113, 108, 0.02)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              {/* Category Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    color: category.color,
                  }}
                >
                  {category.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {category.title}
                </h3>
              </div>

              {/* Chips Grid */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="glow-badge"
                    style={{
                      borderColor: 'var(--border-color)',
                      background: 'var(--bg-secondary)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = category.color;
                      e.currentTarget.style.background = '#ffffff';
                      e.currentTarget.style.color = category.color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.background = 'var(--bg-secondary)';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                  >
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
