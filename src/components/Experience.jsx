import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bus, Clock, Users, Compass, Activity, Database, Heart } from 'lucide-react';

const Experience = () => {
  const [selectedProject, setSelectedProject] = useState(0); // 0 = Transit India, 1 = Vaidhya

  // Transit India states
  const [activeRoute, setActiveRoute] = useState(0);
  const [isPeakHour, setIsPeakHour] = useState(false);

  // Vaidhya states
  const [activeCase, setActiveCase] = useState(0);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Simulated routes for Transit India dashboard
  const routes = [
    {
      id: 'R-77A',
      from: 'SKCET Campus',
      to: 'Gandhipuram Terminal',
      eta: '18 mins',
      status: 'On Time',
      occupancy: 'Moderate',
      vehicles: 4,
      flow: 92,
    },
    {
      id: 'R-12B',
      from: 'Railway Junction',
      to: 'City Technology Park',
      eta: '34 mins',
      status: 'Delayed',
      occupancy: 'High',
      vehicles: 6,
      flow: 64,
    },
    {
      id: 'R-09F',
      from: 'Airport Gateway',
      to: 'University Circle',
      eta: '12 mins',
      status: 'On Time',
      occupancy: 'Low',
      vehicles: 3,
      flow: 98,
    },
  ];

  // Vaidhya cases data
  const vaidhyaCases = [
    {
      id: 'Case V-104',
      symptom: 'High Fever & Rashes',
      triage: 'Urgent / Pediatric',
      assessment: 'Suspected viral exanthem with high pyrexia. AI recommendation: Immediate pediatric consultation. Dispatch medication kit #2.',
      stock: 'Paracetamol 94%',
    },
    {
      id: 'Case V-105',
      symptom: 'Persistent Dry Cough',
      triage: 'Standard / Chest',
      assessment: 'Bronchial irritation with mild wheezing. AI recommendation: Schedule general clinical teleconsultation within 24 hours.',
      stock: 'Amoxicillin: Low Stock (Auto-ordered)',
    },
    {
      id: 'Case V-106',
      symptom: 'Acute Joint Inflammation',
      triage: 'Moderate / Ortho',
      assessment: 'Chronic joint swelling with mobility restriction. AI recommendation: Refer to orthopedics. Prescribe pain management protocol.',
      stock: 'Ibuprofen 88%',
    },
  ];

  const projectsData = [
    {
      name: 'Transit India',
      subtitle: 'Intelligent Public Transportation Management Platform',
      role: 'Development Team Member',
      description: 'Collaborated to design and develop a smart dispatch scheduling and routing framework, mitigating bottleneck traffic constraints across urban corridors.',
      tag: 'Transportation Case Study',
      icon: <Compass size={14} />,
      contributions: [
        'Product Research',
        'User Experience Planning',
        'System Workflow Design',
        'Feature Ideation',
        'Collaborative Development',
      ]
    },
    {
      name: 'Vaidhya',
      subtitle: 'Rural Telemedicine Ecosystem & AI Triage Platform',
      role: 'Core Systems Developer',
      description: 'Built a low-bandwidth hub-and-spoke telemedicine solution designed for low-connectivity Indian regions. Integrated AI symptom assessment, MQTT synchronizers, and ABHA digital health records.',
      tag: 'Healthcare Case Study',
      icon: <Heart size={14} />,
      contributions: [
        'Symptom Triage Logic',
        'Offline-First Sync Protocols',
        'MQTT Messaging Gateway',
        'ABHA API Integration',
        'Multilingual Voice Assistant UX',
      ]
    }
  ];

  const getMetrics = () => {
    if (selectedProject === 0) {
      return [
        { label: 'Collaborators Active', value: '5+', icon: <Users size={16} /> },
        { label: 'Optimized Flow Rate', value: isPeakHour ? '78%' : '94%', icon: <Activity size={16} /> },
        { label: 'System Response Latency', value: '180ms', icon: <Clock size={16} /> },
      ];
    } else {
      return [
        { label: 'Case Triaging Speed', value: '< 2.4s', icon: <Activity size={16} /> },
        { label: 'Offline Data Sync Rate', value: isOfflineMode ? '0% (Buffered)' : '100% (MQTT)', icon: <Database size={16} /> },
        { label: 'Min Operating Bandwidth', value: '1.2 kbps', icon: <Clock size={16} /> },
      ];
    }
  };

  const currentProj = projectsData[selectedProject];
  const metrics = getMetrics();

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-subtitle">Case Study</span>
          <h2 className="section-title">Project Development Experience</h2>
        </div>

        {/* Project Tab Switcher */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '1rem', 
            marginBottom: '2.5rem' 
          }}
        >
          {projectsData.map((project, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedProject(idx)}
              style={{
                background: selectedProject === idx ? 'var(--color-electric-blue)' : '#ffffff',
                color: selectedProject === idx ? '#ffffff' : 'var(--text-secondary)',
                border: `1px solid ${selectedProject === idx ? 'var(--color-electric-blue)' : 'var(--border-color)'}`,
                padding: '0.6rem 1.5rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: selectedProject === idx ? '0 4px 12px rgba(194, 65, 12, 0.15)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (selectedProject !== idx) {
                  e.currentTarget.style.background = 'rgba(194, 65, 12, 0.05)';
                  e.currentTarget.style.borderColor = 'rgba(194, 65, 12, 0.3)';
                  e.currentTarget.style.color = 'var(--color-electric-blue)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedProject !== idx) {
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {project.name}
            </button>
          ))}
        </div>

        {/* Featured Case Study Card */}
        <motion.div
          key={selectedProject}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card"
          style={{
            background: '#ffffff',
            borderColor: 'var(--border-color)',
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            padding: '3rem',
            boxShadow: '0 10px 30px rgba(120, 113, 108, 0.02)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(194, 65, 12, 0.2)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(120, 113, 108, 0.06)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-color)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(120, 113, 108, 0.02)';
          }}
        >
          {/* Layout Grid */}
          <div className="case-study-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }}>
            
            {/* Left: Contributions, Role, & Info */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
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
                  width: 'fit-content',
                  marginBottom: '1.25rem',
                }}
              >
                {currentProj.icon}
                {currentProj.tag}
              </div>

              <h3
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  lineHeight: '1.2',
                  marginBottom: '0.5rem',
                }}
              >
                {currentProj.name}
              </h3>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--color-electric-blue)',
                  fontWeight: 500,
                  marginBottom: '1.5rem',
                }}
              >
                {currentProj.subtitle}
              </p>

              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Role:</span>
                <span
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    background: 'var(--bg-secondary)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {currentProj.role}
                </span>
              </div>

              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
                {currentProj.description}
              </p>

              {/* Contributions Badges */}
              <div style={{ marginBottom: '2.5rem' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  My Contributions
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {currentProj.contributions.map((contr, idx) => (
                    <div
                      key={idx}
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        padding: '0.35rem 0.75rem',
                        borderRadius: '6px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {contr}
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                {metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      padding: '1rem',
                      borderRadius: '8px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ color: 'var(--color-electric-blue)', display: 'inline-flex', marginBottom: '0.5rem' }}>
                      {metric.icon}
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                      {metric.value}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Simulated Dashboard Mockup */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {selectedProject === 0 ? (
                /* Transit India Mockup */
                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    position: 'relative',
                    overflow: 'hidden',
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.01)',
                  }}
                >
                  {/* Simulated Screen Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }} />
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }} />
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }} />
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: '0.4rem', fontFamily: 'monospace' }}>
                        transit-panel v1.4.2
                      </span>
                    </div>

                    <button
                      onClick={() => setIsPeakHour(!isPeakHour)}
                      style={{
                        background: isPeakHour ? '#fee2e2' : '#dcfce7',
                        border: `1px solid ${isPeakHour ? '#fca5a5' : '#86efac'}`,
                        color: isPeakHour ? '#dc2626' : '#15803d',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {isPeakHour ? 'Peak Hour: Active' : 'Standard Flow'}
                    </button>
                  </div>

                  {/* Simulated Live Routing List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1.25rem' }}>
                    {routes.map((route, idx) => (
                      <div
                        key={route.id}
                        onClick={() => setActiveRoute(idx)}
                        style={{
                          background: activeRoute === idx ? '#ffffff' : 'transparent',
                          border: `1px solid ${activeRoute === idx ? 'var(--color-electric-blue)' : 'var(--border-color)'}`,
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          transition: 'all 0.2s ease',
                          boxShadow: activeRoute === idx ? '0 2px 4px rgba(0,0,0,0.01)' : 'none',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <Bus size={16} style={{ color: activeRoute === idx ? 'var(--color-electric-blue)' : 'var(--text-muted)' }} />
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{route.id}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                              {route.from} → {route.to}
                            </div>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              color: route.status === 'Delayed' ? '#dc2626' : 'var(--color-magenta)',
                            }}
                          >
                            {isPeakHour && idx === 0 ? 'Delayed (+12m)' : route.status}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            ETA: {isPeakHour && idx === 0 ? '30 mins' : route.eta}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Route detail metrics visual */}
                  <div
                    style={{
                      background: '#ffffff',
                      border: '1px solid var(--border-color)',
                      padding: '1rem',
                      borderRadius: '8px',
                      flexGrow: 1,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Active Route Details</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-electric-blue)', fontWeight: 600 }}>{routes[activeRoute].id}</span>
                    </div>
                    
                    <div style={{ marginBottom: '0.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                        <span>Traffic Efficiency Flow</span>
                        <span>{isPeakHour ? Math.max(10, routes[activeRoute].flow - 25) : routes[activeRoute].flow}%</span>
                      </div>
                      <div style={{ width: '100%', height: '4px', background: 'var(--bg-secondary)', borderRadius: '2px', overflow: 'hidden' }}>
                        <motion.div
                          animate={{
                            width: `${isPeakHour ? Math.max(10, routes[activeRoute].flow - 25) : routes[activeRoute].flow}%`
                          }}
                          style={{
                            height: '100%',
                            background: 'var(--color-electric-blue)',
                            borderRadius: '2px',
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.7rem' }}>
                      <div style={{ padding: '0.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
                        <div style={{ color: 'var(--text-muted)' }}>Occupancy</div>
                        <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: '0.1rem' }}>
                          {isPeakHour ? 'High Capacity' : routes[activeRoute].occupancy}
                        </div>
                      </div>
                      <div style={{ padding: '0.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
                        <div style={{ color: 'var(--text-muted)' }}>Dispatch Fleet</div>
                        <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: '0.1rem' }}>
                          {routes[activeRoute].vehicles} Active Buses
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Vaidhya Care Portal Mockup */
                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    position: 'relative',
                    overflow: 'hidden',
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.01)',
                  }}
                >
                  {/* Simulated Screen Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }} />
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }} />
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }} />
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: '0.4rem', fontFamily: 'monospace' }}>
                        vaidhya-portal v2.1.0
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        if (!isSyncing) {
                          setIsOfflineMode(!isOfflineMode);
                        }
                      }}
                      disabled={isSyncing}
                      style={{
                        background: isOfflineMode ? '#fee2e2' : '#dcfce7',
                        border: `1px solid ${isOfflineMode ? '#fca5a5' : '#86efac'}`,
                        color: isOfflineMode ? '#dc2626' : '#15803d',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        cursor: isSyncing ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {isOfflineMode ? 'Network: Offline (MQTT Buffered)' : 'Network: Online (MQTT Sync)'}
                    </button>
                  </div>

                  {/* Simulated Live Triage List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1.25rem' }}>
                    {vaidhyaCases.map((caseItem, idx) => (
                      <div
                        key={caseItem.id}
                        onClick={() => setActiveCase(idx)}
                        style={{
                          background: activeCase === idx ? '#ffffff' : 'transparent',
                          border: `1px solid ${activeCase === idx ? 'var(--color-electric-blue)' : 'var(--border-color)'}`,
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          transition: 'all 0.2s ease',
                          boxShadow: activeCase === idx ? '0 2px 4px rgba(0,0,0,0.01)' : 'none',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <Activity size={16} style={{ color: activeCase === idx ? 'var(--color-electric-blue)' : 'var(--text-muted)' }} />
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{caseItem.id}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                              {caseItem.symptom}
                            </div>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              color: caseItem.triage.includes('Urgent') ? '#dc2626' : caseItem.triage.includes('Moderate') ? '#b45309' : 'var(--color-magenta)',
                            }}
                          >
                            {caseItem.triage}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            {isOfflineMode ? 'Buffered' : 'Synced'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Case detail metrics visual */}
                  <div
                    style={{
                      background: '#ffffff',
                      border: '1px solid var(--border-color)',
                      padding: '1rem',
                      borderRadius: '8px',
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>AI Symptom Triage Analysis</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-electric-blue)', fontWeight: 600 }}>{vaidhyaCases[activeCase].id}</span>
                      </div>
                      
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '0.75rem' }}>
                        {vaidhyaCases[activeCase].assessment}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Medicine Stock:</span>
                        <span>{vaidhyaCases[activeCase].stock}</span>
                      </div>
                    </div>

                    {isOfflineMode && (
                      <div style={{ marginTop: '1rem' }}>
                        <button
                          onClick={() => {
                            setIsSyncing(true);
                            setTimeout(() => {
                              setIsOfflineMode(false);
                              setIsSyncing(false);
                            }, 1500);
                          }}
                          disabled={isSyncing}
                          style={{
                            width: '100%',
                            background: 'var(--color-electric-blue)',
                            color: '#ffffff',
                            border: 'none',
                            padding: '0.5rem',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            cursor: isSyncing ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 2px 8px rgba(194, 65, 12, 0.15)',
                            transition: 'background 0.2s',
                          }}
                        >
                          {isSyncing ? (
                            <>
                              <div className="animate-spin" style={{
                                width: '12px',
                                height: '12px',
                                border: '2px solid #ffffff',
                                borderTop: '2px solid transparent',
                                borderRadius: '50%',
                              }} />
                              Syncing Buffered Data...
                            </>
                          ) : (
                            'Push Offline Queue via MQTT'
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

          </div>
        </motion.div>

      </div>

      <style>{`
        .case-study-grid {
          grid-template-columns: 1fr !important;
        }
        @media (min-width: 992px) {
          .case-study-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Experience;
