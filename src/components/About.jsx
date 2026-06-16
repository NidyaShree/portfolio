import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, BookOpen, Target, Sparkles } from 'lucide-react';

const About = () => {
  const milestones = [
    {
      id: 1,
      title: 'Curiosity & Inception',
      subtitle: 'The Spark of Coding',
      icon: <BookOpen size={20} />,
      content: 'My journey into software engineering began with curiosity and a desire to understand how technology shapes the world around us. I started experimenting with code, exploring logic, and understanding the core mechanics of software.',
      color: 'var(--color-cyan)',
      date: 'Foundations'
    },
    {
      id: 2,
      title: 'Foundational Mastery',
      subtitle: 'Building Core Competencies',
      icon: <Award size={20} />,
      content: 'Through self-driven learning and continuous exploration, I built a strong foundation in Data Structures & Algorithms (DSA), Full-Stack Development, and Artificial Intelligence paradigms. I focused on clean architectures and efficient problem-solving.',
      color: 'var(--color-electric-blue)',
      date: 'Skill Acceleration'
    },
    {
      id: 3,
      title: 'Academic Integration',
      subtitle: 'Sri Krishna College of Engineering & Technology',
      icon: <Calendar size={20} />,
      content: 'Currently pursuing Computer Science and Engineering at SKCET, I enjoy building scalable applications, participating in hackathons, and expanding my technical expertise alongside peer developers and faculty.',
      color: 'var(--color-purple)',
      date: 'Present Day'
    },
    {
      id: 4,
      title: 'Future Vision & AI',
      subtitle: 'Intelligent Systems & RAG',
      icon: <Target size={20} />,
      content: 'My long-term goal is to create impactful solutions using Machine Learning, Retrieval-Augmented Generation (RAG), and autonomous AI Agents. I aim to construct technology that bridges complex data with real-world human needs.',
      color: 'var(--color-magenta)',
      date: 'Future Horizon'
    }
  ];

  return (
    <section id="about" className="section-padding" style={{ position: 'relative', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-subtitle">Biography</span>
          <h2 className="section-title">My Journey</h2>
        </div>

        {/* Timeline Grid */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Vertical central line */}
          <div
            style={{
              position: 'absolute',
              left: '20px',
              top: '10px',
              bottom: '10px',
              width: '2px',
              background: 'linear-gradient(to bottom, var(--color-cyan), var(--color-electric-blue), var(--color-purple), var(--color-magenta))',
              opacity: 0.15,
            }}
            className="timeline-line"
          />

          {/* Timeline Milestones */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {milestones.map((milestone, idx) => (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{
                  display: 'flex',
                  position: 'relative',
                  paddingLeft: '60px',
                }}
              >
                {/* Glowing Node Marker */}
                <div
                  style={{
                    position: 'absolute',
                    left: '7px',
                    top: '6px',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#ffffff',
                    border: `2px solid ${milestone.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: milestone.color,
                    boxShadow: `0 2px 8px rgba(0,0,0,0.02)`,
                    zIndex: 10,
                  }}
                  className="timeline-node"
                >
                  <Sparkles size={10} style={{ fill: milestone.color }} />
                </div>

                {/* Milestone Details Card */}
                <div
                  className="glass-card"
                  style={{
                    width: '100%',
                    padding: '2rem',
                    background: '#ffffff',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-electric-blue)';
                    e.currentTarget.style.boxShadow = `0 10px 15px -3px rgba(120, 113, 108, 0.06)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
                  }}
                >
                  {/* Card Header */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          color: milestone.color,
                        }}
                      >
                        {milestone.subtitle}
                      </span>
                      <h3 style={{ fontSize: '1.25rem', marginTop: '0.25rem', color: 'var(--text-primary)' }}>
                        {milestone.title}
                      </h3>
                    </div>
                    
                    <span
                      style={{
                        padding: '0.25rem 0.625rem',
                        borderRadius: '9999px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {milestone.date}
                    </span>
                  </div>

                  {/* Card Body */}
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                    {milestone.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
