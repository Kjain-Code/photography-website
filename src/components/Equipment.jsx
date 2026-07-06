import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { equipment } from '../data/data';

const Equipment = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  // Remove ✓: const categories = [...new Set(equipment.map(e => e.category))];

  return (
    <section id="equipment" ref={ref} style={{
      padding: '120px 5%', background: '#111111',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Decorative */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', right: '-200px', top: '50%',
          width: '500px', height: '500px', borderRadius: '50%',
          border: '1px solid rgba(212,175,55,0.05)',
          transform: 'translateY(-50%)'
        }}
      />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="equip-grid">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            <div className="section-subtitle">Our Arsenal</div>
            <h2 className="section-title">
              Professional<br />
              Grade <span>Gear</span>
            </h2>
            <div className="gold-line" />
            <p style={{
              fontFamily: "'Inter', sans-serif",
              color: '#888', fontSize: '1rem', lineHeight: 1.8,
              marginBottom: '2rem'
            }}>
              We invest in the best equipment so your memories look nothing short of cinematic. Every lens, every light, every drone is chosen with precision for maximum visual impact.
            </p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#D4AF37', fontSize: '1.2rem',
              fontStyle: 'italic', lineHeight: 1.7
            }}>
              "The right tool in the right hands creates magic."
            </p>
          </motion.div>

          {/* Right - Grid */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px'
            }}>
              {equipment.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.06 + 0.4 }}
                  whileHover={{ scale: 1.05, background: 'rgba(212,175,55,0.1)' }}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(212,175,55,0.1)',
                    padding: '1.2rem 1rem',
                    textAlign: 'center', cursor: 'none',
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{item.icon}</div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.7rem', fontWeight: 600,
                    color: '#CCC', marginBottom: '4px'
                  }}>
                    {item.name}
                  </div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.6rem', letterSpacing: '1.5px',
                    textTransform: 'uppercase', color: '#D4AF37'
                  }}>
                    {item.category}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .equip-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Equipment;