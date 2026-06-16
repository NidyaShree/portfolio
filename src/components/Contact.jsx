import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, Loader2, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formState, setFormState] = useState('idle'); // idle, loading, success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormState('loading');
    
    // Simulate API transmission
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  const socialLinks = [
    {
      name: 'Email',
      value: 'lakshmiaruna897@gmail.com',
      href: 'mailto:lakshmiaruna897@gmail.com',
      icon: <Mail size={20} />,
      color: 'var(--color-electric-blue)',
    },
    {
      name: 'LinkedIn',
      value: 'linkedin.com/in/nidyashree-thulasiraman',
      href: 'https://www.linkedin.com/in/nidyashree-thulasiraman-9501b0380/?skipRedirect=true',
      icon: <Linkedin size={20} />,
      color: 'var(--color-electric-blue)',
    },
    {
      name: 'GitHub',
      value: 'github.com/NidyaShree',
      href: 'https://github.com/NidyaShree',
      icon: <Github size={20} />,
      color: 'var(--color-electric-blue)',
    },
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
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      
      {/* Kolam Corner Brackets */}
      <KolamCorner style={{ top: '16px', left: '16px' }} />
      <KolamCorner style={{ top: '16px', right: '16px', transform: 'scaleX(-1)' }} />
      <KolamCorner style={{ bottom: '16px', left: '16px', transform: 'scaleY(-1)' }} />
      <KolamCorner style={{ bottom: '16px', right: '16px', transform: 'scale(-1)' }} />

      <div className="container">
        
        {/* Contact Layout Grid */}
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem' }}>
          
          {/* Left Column: Information & Pitch */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span className="section-subtitle" style={{ textAlign: 'left' }}>Connect</span>
            <h2
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3rem)',
                fontWeight: 800,
                lineHeight: '1.2',
                marginBottom: '1.5rem',
                color: 'var(--text-primary)',
              }}
            >
              Let's Build Something Meaningful Together
            </h2>
            
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.7' }}>
              I am actively seeking internship opportunities where I can contribute, learn from experienced professionals, and continue growing as a developer. Let's discuss collaboration, research opportunities, or software design.
            </p>

            {/* Social List Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {socialLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.25rem 1.5rem',
                    textDecoration: 'none',
                    background: '#ffffff',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    transition: 'all 0.2s ease',
                    boxShadow: '0 1px 2px rgba(120, 113, 108, 0.01)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = link.color;
                    e.currentTarget.style.background = 'var(--bg-secondary)';
                    e.currentTarget.querySelector('.social-arrow').style.transform = 'translate(3px, -3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.background = '#ffffff';
                    e.currentTarget.querySelector('.social-arrow').style.transform = 'none';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ color: link.color, display: 'flex' }}>
                      {link.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{link.name}</div>
                      <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 600 }}>{link.value}</div>
                    </div>
                  </div>
                  <div className="social-arrow" style={{ color: 'var(--text-muted)', transition: 'transform 0.2s' }}>
                    <ArrowUpRight size={18} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card"
              style={{
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                padding: '2.5rem',
                boxShadow: '0 10px 30px rgba(120, 113, 108, 0.02)',
              }}
            >
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '2rem' }}>Send a Message</h3>

              {formState === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    textAlign: 'center',
                    padding: '2rem 0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <CheckCircle2 size={48} style={{ color: 'var(--color-magenta)' }} />
                  <div>
                    <h4 style={{ color: 'var(--text-primary)', fontSize: '1.15rem', marginBottom: '0.25rem' }}>Message Transmitted</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      Thank you! I will get in touch with you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setFormState('idle')}
                    className="btn-secondary"
                    style={{ marginTop: '1rem', padding: '0.5rem 1.25rem', fontSize: '0.8rem' }}
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Name field */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        background: '#ffffff',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        padding: '0.75rem 0.875rem',
                        color: 'var(--text-primary)',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-electric-blue)';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(194, 65, 12, 0.08)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Email field */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        background: '#ffffff',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        padding: '0.75rem 0.875rem',
                        color: 'var(--text-primary)',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-electric-blue)';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(194, 65, 12, 0.08)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Message field */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Brief details about your inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{
                        background: '#ffffff',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        padding: '0.75rem 0.875rem',
                        color: 'var(--text-primary)',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        resize: 'none',
                        transition: 'all 0.2s',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-electric-blue)';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(194, 65, 12, 0.08)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="btn-primary"
                    style={{
                      width: '100%',
                      padding: '0.8rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 600,
                      cursor: formState === 'loading' ? 'not-allowed' : 'pointer',
                      borderRadius: '6px',
                    }}
                  >
                    {formState === 'loading' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>

        {/* Elegant Footer */}
        <footer
          style={{
            marginTop: '6rem',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '2.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Designed & Engineered by <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>T. Nidyashree</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} T. Nidyashree. All rights reserved.
          </div>
        </footer>

      </div>

      {/* Mobile media queries overrides */}
      <style>{`
        .contact-grid {
          grid-template-columns: 1fr !important;
        }
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
        @media (max-width: 768px) {
          .kolam-decorator {
            display: none !important;
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Contact;
