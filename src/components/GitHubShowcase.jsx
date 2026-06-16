import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitPullRequest, GitFork, Star, Database, GitCommit, Flame, Calendar } from 'lucide-react';

const GitHubShowcase = () => {
  const [hoveredDay, setHoveredDay] = useState(null);
  const [selectedRepo, setSelectedRepo] = useState(0);

  // Simulated contributions grid (7 rows x 36 columns = 252 days)
  const generateGrid = () => {
    const grid = [];
    for (let i = 0; i < 7; i++) {
      const row = [];
      for (let j = 0; j < 36; j++) {
        const val = Math.floor(Math.sin((i * j) / 5) * 2.5 + 2);
        row.push(Math.max(0, Math.min(4, val)));
      }
      grid.push(row);
    }
    return grid;
  };

  const gridData = generateGrid();

  const mockRepos = [
    {
      name: 'transit-india-core',
      description: 'Central orchestrator scheduling system and dispatch matrixing pipelines.',
      stars: 12,
      forks: 3,
      lang: 'TypeScript',
      langColor: '#3178c6',
    },
    {
      name: 'agentic-rag-service',
      description: 'Self-correcting RAG pipeline querying knowledge bases via custom vector indexes.',
      stars: 18,
      forks: 5,
      lang: 'Python',
      langColor: '#3572A5',
    },
    {
      name: 'ecom-api-express',
      description: 'Scalable Express.js API layer featuring rate limiters and auth routing structures.',
      stars: 8,
      forks: 2,
      lang: 'JavaScript',
      langColor: '#f1e05a',
    },
  ];

  const stats = [
    { label: 'Yearly Commits', value: '1,482', icon: <GitCommit size={16} /> },
    { label: 'Active Streak', value: '54 Days', icon: <Flame size={16} /> },
    { label: 'Pull Requests', value: '87 Closed', icon: <GitPullRequest size={16} /> },
  ];

  const colors = [
    '#f4efe6', // 0: warm linen empty
    '#ffedd5', // 1: very light terracotta
    '#fed7aa', // 2: light terracotta
    '#f97316', // 3: medium terracotta
    '#c2410c', // 4: dark terracotta / rust
  ];

  return (
    <section id="github" className="section-padding" style={{ position: 'relative', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-subtitle">Open Source</span>
          <h2 className="section-title">GitHub Activity Hub</h2>
        </div>

        {/* Dashboard Grid */}
        <div className="github-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          
          {/* Left Column: Contribution Grid & Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Contribution Calendar Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card"
              style={{
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.20rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={18} style={{ color: 'var(--color-electric-blue)' }} />
                  Contribution Calendar
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {hoveredDay !== null ? `${hoveredDay} commits` : 'Hover squares for activity'}
                </span>
              </div>

              {/* Grid Wrapper */}
              <div style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '480px' }}>
                  {gridData.map((row, rIdx) => (
                    <div key={rIdx} style={{ display: 'flex', gap: '4px' }}>
                      {row.map((val, cIdx) => (
                        <div
                          key={cIdx}
                          onMouseEnter={() => setHoveredDay(val)}
                          onMouseLeave={() => setHoveredDay(null)}
                          style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '2px',
                            background: colors[val],
                            cursor: 'pointer',
                            transition: 'all 0.1s ease',
                          }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                <span>Less</span>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: colors[0] }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: colors[1] }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: colors[2] }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: colors[3] }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: colors[4] }} />
                </div>
                <span>More</span>
              </div>
            </motion.div>

            {/* Quick stats board */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              {stats.map((s, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border-color)',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    textAlign: 'center',
                    boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02)',
                  }}
                >
                  <span style={{ color: 'var(--color-electric-blue)', display: 'inline-flex', marginBottom: '0.25rem' }}>{s.icon}</span>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Featured Repos & Language Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card"
              style={{
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                boxShadow: '0 4px 6px -1px rgba(120, 113, 108, 0.02)',
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Database size={18} style={{ color: 'var(--color-purple)' }} />
                  Featured Repositories
                </h3>

                {/* Repos lists */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  {mockRepos.map((repo, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedRepo(idx)}
                      style={{
                        background: selectedRepo === idx ? 'var(--bg-secondary)' : 'transparent',
                        border: `1px solid ${selectedRepo === idx ? 'var(--color-purple)' : 'var(--border-color)'}`,
                        borderRadius: '8px',
                        padding: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'monospace' }}>
                          {repo.name}
                        </span>
                        <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                            <Star size={12} /> {repo.stars}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                            <GitFork size={12} /> {repo.forks}
                          </span>
                        </div>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {repo.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Language split stats */}
              <div>
                <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  Languages Profile
                </h4>

                {/* Progress bar */}
                <div style={{ width: '100%', height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden', display: 'flex', marginBottom: '0.75rem' }}>
                  <div style={{ width: '48%', background: '#c2410c' }} /> {/* TS -> Terracotta */}
                  <div style={{ width: '30%', background: '#854d0e' }} /> {/* Python -> Ochre */}
                  <div style={{ width: '16%', background: '#b45309' }} /> {/* JS -> Amber */}
                  <div style={{ width: '6%', background: '#cbd5e1' }} />  {/* Other */}
                </div>

                {/* Legend */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c2410c' }} />
                    TypeScript (48%)
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#854d0e' }} />
                    Python (30%)
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#b45309' }} />
                    JavaScript (16%)
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#cbd5e1' }} />
                    Other (6%)
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>

      <style>{`
        .github-dashboard-grid {
          grid-template-columns: 1fr !important;
        }
        @media (min-width: 992px) {
          .github-dashboard-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default GitHubShowcase;
