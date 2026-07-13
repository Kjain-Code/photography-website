import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '../data/data';
import { FiArrowRight } from 'react-icons/fi';

const Services = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" ref={ref} style={{
      padding: '120px 5%', background: '#111111',
      position: 'relative'
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '30%', height: '100%',
        background: 'radial-gradient(ellipse at left, rgba(212,175,55,0.04) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-subtitle"
          >
            What We Do
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title"
            style={{ marginBottom: '1rem' }}
          >
            Our <span>Services</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3 }}
            style={{
              width: '60px', height: '2px',
              background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
              margin: '1.5rem auto'
            }}
          />
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '1.5px',
          background: 'rgba(212,175,55,0.1)'
        }}>
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              onClick={() => window.open('/Ganesh_Creation_Pricing_Proposal.pdf', '_blank')}
              style={{
                background: hovered === i ? 'rgba(212,175,55,0.08)' : '#111111',
                padding: '3rem 2.5rem',
                position: 'relative', overflow: 'hidden',
                cursor: 'none',
                transition: 'background 0.4s ease'
              }}
            >
              {/* Corner accent */}
              <AnimatePresence>
                {hovered === i && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      position: 'absolute', top: 0, left: 0,
                      width: '3px', height: '100%',
                      background: 'linear-gradient(to bottom, transparent, #D4AF37, transparent)'
                    }}
                  />
                )}
              </AnimatePresence>

              <motion.div
                animate={{ scale: hovered === i ? 1.1 : 1 }}
                style={{
                  fontSize: '2.5rem', marginBottom: '1.5rem',
                  display: 'inline-block'
                }}
              >
                {service.icon}
              </motion.div>

              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem', fontWeight: 600,
                color: '#FFFFFF', marginBottom: '1rem'
              }}>
                {service.title}
              </h3>

              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem', color: '#888',
                lineHeight: 1.8, marginBottom: '1.5rem'
              }}>
                {service.description}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem', color: '#D4AF37',
                  fontWeight: 600, letterSpacing: '0.5px'
                }}>
                  {service.price}
                </span>
                <motion.div
                  animate={{ x: hovered === i ? 0 : -10, opacity: hovered === i ? 1 : 0 }}
                  style={{ color: '#D4AF37' }}
                >
                  <FiArrowRight size={18} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: '4rem' }}
        >
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.3rem', color: '#888', fontStyle: 'italic',
            marginBottom: '1.5rem'
          }}>
            "Every project is unique. Let's discuss yours."
          </p>
          <a href="https://wa.me/918874323005" target="_blank" rel="noreferrer" className="btn-gold" style={{ textDecoration: 'none' }}>
            Get Custom Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;