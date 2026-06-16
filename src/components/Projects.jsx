import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ShoppingCart, Heart, ArrowRight, RefreshCw, Sun, CloudRain } from 'lucide-react';
import { Github } from './Icons';

const Projects = () => {
  // 1. E-Commerce Mock State
  const [cartCount, setCartCount] = useState(0);

  // 2. Task Manager Mock State
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Design System Schema', status: 'done' },
    { id: 2, text: 'Integrate PostgreSQL DB', status: 'progress' },
    { id: 3, text: 'Setup OAuth Middleware', status: 'todo' },
  ]);

  const cycleTaskStatus = (id) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'todo' ? 'progress' : t.status === 'progress' ? 'done' : 'todo';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  // 3. Blog Platform Mock State
  const [blogLikes, setBlogLikes] = useState(42);
  const [hasLiked, setHasLiked] = useState(false);

  // 4. Weather App Mock State
  const [weatherCity, setWeatherCity] = useState('New York');
  const weatherData = {
    'New York': { temp: '72°F', condition: 'Sunny', icon: <Sun size={24} style={{ color: '#FDB813' }} /> },
    'London': { temp: '58°F', condition: 'Rainy', icon: <CloudRain size={24} style={{ color: '#4B9CD3' }} /> },
    'Tokyo': { temp: '64°F', condition: 'Clear', icon: <Sun size={24} style={{ color: '#FDB813' }} /> },
  };

  // 5. Currency Converter Mock State
  const [usdAmount, setUsdAmount] = useState(10);

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-subtitle">Work & Code</span>
          <h2 className="section-title">Centerpiece Showcase</h2>
        </div>

        {/* Stripe/Vercel Grid */}
        <div className="projects-grid" style={{ display: 'grid', gap: '2rem' }}>
          
          {/* Row 1: Featured E-Commerce (2cols on desktop) & Task Management */}
          <div className="projects-row" style={{ display: 'grid', gap: '2rem' }}>
            
            {/* Project 1: E-Commerce */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '440px',
                background: '#ffffff',
                borderColor: 'var(--border-color)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-electric-blue)';
                e.currentTarget.style.boxShadow = `0 12px 20px -8px rgba(120, 113, 108, 0.06)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
              }}
            >
              <div>
                {/* Visual Showcase (Micro App) */}
                <div
                  style={{
                    height: '180px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Storefront Simulation</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.8rem', background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.25rem 0.5rem', borderRadius: '6px' }}>
                      <ShoppingCart size={14} style={{ color: 'var(--color-electric-blue)' }} />
                      <span>Cart: {cartCount}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: '#ffffff', padding: '0.875rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: '0 2px 4px rgba(0,0,0,0.01)' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--color-electric-blue)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
                      AI
                    </div>
                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Neural-Link Processor v2</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>$299.99</div>
                    </div>
                    <button
                      onClick={() => setCartCount(c => c + 1)}
                      style={{
                        background: 'var(--color-electric-blue)',
                        color: '#fff',
                        border: 'none',
                        padding: '0.4rem 0.8rem',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'opacity 0.2s',
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                <span style={{ fontSize: '0.75rem', color: 'var(--color-electric-blue)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full-Stack</span>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', margin: '0.25rem 0 0.5rem 0' }}>E-Commerce Platform</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  A comprehensive storefront architecture equipped with product inventory controllers, secure payment routing pipelines, and automated order receipting processes.
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {['React.js', 'Node.js', 'Express.js', 'PostgreSQL'].map(b => (
                    <span key={b} style={{ fontSize: '0.7rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-secondary)' }}>{b}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <a href="https://github.com/NidyaShree/Verdant-ECommerce-Store-" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <Github size={14} />
                  Codebase
                </a>
                <a href="#" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              </div>
            </motion.div>

            {/* Project 2: Task Management */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '440px',
                background: '#ffffff',
                borderColor: 'var(--border-color)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-purple)';
                e.currentTarget.style.boxShadow = `0 12px 20px -8px rgba(120, 113, 108, 0.06)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
              }}
            >
              <div>
                {/* Visual Showcase (Micro App) */}
                <div
                  style={{
                    height: '180px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Interactive Kanban Board</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--color-purple)', fontWeight: 600 }}>Click Cards to Move</span>
                  </div>

                  {tasks.map(t => (
                    <div
                      key={t.id}
                      onClick={() => cycleTaskStatus(t.id)}
                      style={{
                        background: '#ffffff',
                        border: '1px solid var(--border-color)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '6px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.01)',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-purple)'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                    >
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)', textDecoration: t.status === 'done' ? 'line-through' : 'none', opacity: t.status === 'done' ? 0.5 : 1 }}>{t.text}</span>
                      <span
                        style={{
                          fontSize: '0.6rem',
                          padding: '0.15rem 0.4rem',
                          borderRadius: '4px',
                          fontWeight: 600,
                          background: t.status === 'done' ? '#dcfce7' : t.status === 'progress' ? 'rgba(194, 65, 12, 0.06)' : '#f4efe6',
                          color: t.status === 'done' ? 'var(--color-magenta)' : t.status === 'progress' ? 'var(--color-electric-blue)' : 'var(--text-muted)',
                          border: `1px solid ${t.status === 'done' ? '#bbf7d0' : t.status === 'progress' ? 'rgba(194, 65, 12, 0.2)' : 'var(--border-color)'}`,
                        }}
                      >
                        {t.status === 'done' ? 'Done' : t.status === 'progress' ? 'Active' : 'Todo'}
                      </span>
                    </div>
                  ))}
                </div>

                <span style={{ fontSize: '0.75rem', color: 'var(--color-purple)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Real-time</span>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', margin: '0.25rem 0 0.5rem 0' }}>Task Management Application</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  An interactive coordination hub optimized for team task assignment, real-time board updates, and task priority matrixing.
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {['React.js', 'Node.js', 'Express.js'].map(b => (
                    <span key={b} style={{ fontSize: '0.7rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-secondary)' }}>{b}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <a href="https://github.com/NidyaShree/Task-Management-Application-CrossRoad" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <Github size={14} />
                  Codebase
                </a>
                <a href="#" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              </div>
            </motion.div>

          </div>

          {/* Row 2: Blogging Platform & Weather / Currency Grid */}
          <div className="projects-row-3col" style={{ display: 'grid', gap: '2rem' }}>
            
            {/* Project 3: Blogging Platform */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '440px',
                background: '#ffffff',
                borderColor: 'var(--border-color)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-purple)';
                e.currentTarget.style.boxShadow = `0 12px 20px -8px rgba(120, 113, 108, 0.06)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
              }}
            >
              <div>
                {/* Visual Showcase (Micro App) */}
                <div
                  style={{
                    height: '180px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Mini Blog Preview</span>
                    <button
                      onClick={() => {
                        setBlogLikes(l => hasLiked ? l - 1 : l + 1);
                        setHasLiked(!hasLiked);
                      }}
                      style={{
                        background: hasLiked ? 'rgba(194, 65, 12, 0.06)' : '#ffffff',
                        border: `1px solid ${hasLiked ? 'var(--color-electric-blue)' : 'var(--border-color)'}`,
                        color: hasLiked ? 'var(--color-electric-blue)' : 'var(--text-secondary)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Heart size={12} fill={hasLiked ? 'var(--color-electric-blue)' : 'none'} />
                      <span>{blogLikes}</span>
                    </button>
                  </div>

                  <div style={{ background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.75rem', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.01)' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>How AI Agents are Reshaping Web Apps</div>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                      Large Language Models are evolving from basic text assistants into autonomous agents...
                    </p>
                  </div>
                </div>

                <span style={{ fontSize: '0.75rem', color: 'var(--color-purple)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>TypeScript</span>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', margin: '0.25rem 0 0.5rem 0' }}>Blogging Platform</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  A publication framework featuring user auth structures, dynamic server-side rendering pipelines, and comment tree graphs.
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {['TypeScript', 'React.js', 'Node.js', 'PostgreSQL'].map(b => (
                    <span key={b} style={{ fontSize: '0.7rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-secondary)' }}>{b}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <a href="https://github.com/NidyaShree/Real-time-Blog-App" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <Github size={14} />
                  Codebase
                </a>
                <a href="#" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              </div>
            </motion.div>

            {/* Project 4: Weather App */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '440px',
                background: '#ffffff',
                borderColor: 'var(--border-color)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-cyan)';
                e.currentTarget.style.boxShadow = `0 12px 20px -8px rgba(120, 113, 108, 0.06)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
              }}
            >
              <div>
                {/* Visual Showcase (Micro App) */}
                <div
                  style={{
                    height: '180px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Weather Widget</span>
                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                      {Object.keys(weatherData).map(c => (
                        <button
                          key={c}
                          onClick={() => setWeatherCity(c)}
                          style={{
                            background: weatherCity === c ? 'rgba(194,65,12,0.06)' : 'transparent',
                            border: `1px solid ${weatherCity === c ? 'var(--color-electric-blue)' : 'var(--border-color)'}`,
                            color: weatherCity === c ? 'var(--color-electric-blue)' : 'var(--text-muted)',
                            padding: '0.15rem 0.4rem',
                            borderRadius: '4px',
                            fontSize: '0.65rem',
                            cursor: 'pointer',
                          }}
                        >
                          {c.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem' }}>
                    {weatherData[weatherCity].icon}
                    <div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{weatherData[weatherCity].temp}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{weatherCity} • {weatherData[weatherCity].condition}</div>
                    </div>
                  </div>
                </div>

                <span style={{ fontSize: '0.75rem', color: 'var(--color-cyan)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Utilities</span>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', margin: '0.25rem 0 0.5rem 0' }}>Weather Application</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  A lightweight weather forecast console pulling meteorological details through REST API queries.
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {['React.js', 'REST API', 'CSS Grid'].map(b => (
                    <span key={b} style={{ fontSize: '0.7rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-secondary)' }}>{b}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <Github size={14} />
                  Codebase
                </a>
                <a href="#" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              </div>
            </motion.div>

            {/* Project 5: Currency Converter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '440px',
                background: '#ffffff',
                borderColor: 'var(--border-color)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-magenta)';
                e.currentTarget.style.boxShadow = `0 12px 20px -8px rgba(120, 113, 108, 0.06)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(120, 113, 108, 0.02)';
              }}
            >
              <div>
                {/* Visual Showcase (Micro App) */}
                <div
                  style={{
                    height: '180px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Currency Converter</span>
                    <RefreshCw size={14} style={{ color: 'var(--color-electric-blue)' }} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <input
                        type="number"
                        value={usdAmount}
                        onChange={(e) => setUsdAmount(Number(e.target.value))}
                        style={{
                          width: '70px',
                          background: '#ffffff',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-primary)',
                          borderRadius: '6px',
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.8rem',
                          outline: 'none',
                        }}
                      />
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 600 }}>USD</span>
                    </div>

                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Converts to:
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', background: '#ffffff', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>EUR (€)</span>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{(usdAmount * 0.92).toFixed(2)}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', background: '#ffffff', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>INR (₹)</span>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{(usdAmount * 83.45).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <span style={{ fontSize: '0.75rem', color: 'var(--color-magenta)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Calculations</span>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', margin: '0.25rem 0 0.5rem 0' }}>Currency Converter</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  A lightweight finance calculator that translates currency pricing using direct client integrations.
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {['React.js', 'Calculators', 'CSS Modules'].map(b => (
                    <span key={b} style={{ fontSize: '0.7rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-secondary)' }}>{b}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <Github size={14} />
                  Codebase
                </a>
                <a href="#" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flexGrow: 1 }}>
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              </div>
            </motion.div>

          </div>

        </div>

      </div>

      <style>{`
        .projects-row {
          grid-template-columns: 1fr !important;
        }
        .projects-row-3col {
          grid-template-columns: 1fr !important;
        }
        @media (min-width: 768px) {
          .projects-row {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (min-width: 992px) {
          .projects-row-3col {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
