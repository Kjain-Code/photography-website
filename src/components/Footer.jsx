import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiInstagram, FiPhone, FiMapPin, FiUser } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <footer id="contact" ref={ref} style={{
      background: '#050505',
      borderTop: '1px solid rgba(212,175,55,0.1)',
      padding: '80px 5% 30px'
    }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        {/* Top Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '3rem', marginBottom: '4rem'
        }} className="footer-grid">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '2.3rem', fontWeight: 800,
              color: '#D4AF37', letterSpacing: '2px',
              marginBottom: '4px'
            }}>
              GANESH
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.6rem', letterSpacing: '6px',
              color: '#555', textTransform: 'uppercase',
              marginBottom: '1.5rem'
            }}>
              CREATION
            </div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9rem', color: '#666', lineHeight: 1.8,
              marginBottom: '1.5rem', maxWidth: '280px'
            }}>
              India's premium photography & cinematography studio. Capturing emotions, creating legacies across 50+ cities.
            </p>

            {/* Socials */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[
                { icon: <FiInstagram />, href: 'https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr' },
                { icon: <FaWhatsapp />, href: 'https://wa.me/918874323005' }
              ].map((s, i) => (
                <motion.a
                  key={i} href={s.href} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.2, color: '#D4AF37', y: -3 }}
                  style={{
                    color: '#444', fontSize: '1.1rem',
                    width: '36px', height: '36px',
                    border: '1px solid rgba(212,175,55,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s'
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <h4 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem', letterSpacing: '3px',
              textTransform: 'uppercase', color: '#D4AF37',
              marginBottom: '1.5rem'
            }}>
              Services
            </h4>
            {['Wedding Photography', 'Cinematography', 'Fashion Shoots', 'Corporate Events', 'Destination Shoots', 'Photo Editing'].map((s, i) => (
              <motion.div
                key={i} whileHover={{ x: 5, color: '#D4AF37' }}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem', color: '#666',
                  marginBottom: '10px', cursor: 'none',
                  transition: 'all 0.3s'
                }}
              >
                {s}
              </motion.div>
            ))}
          </motion.div>

          {/* Coverage */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h4 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem', letterSpacing: '3px',
              textTransform: 'uppercase', color: '#D4AF37',
              marginBottom: '1.5rem'
            }}>
              Coverage
            </h4>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.85rem', color: '#666',
              lineHeight: 1.8, marginBottom: '1.2rem', maxWidth: '220px'
            }}>
              We travel across India — from major metros to small towns. No location is too far.
            </p>
            {['North India', 'South India', 'East India', 'West India'].map((zone, i) => (
              <div key={i} style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.85rem', color: '#666',
                marginBottom: '10px',
                display: 'flex', alignItems: 'center', gap: '6px'
              }}>
                <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#D4AF37', display: 'inline-block' }} />
                {zone}
              </div>
            ))}
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h4 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem', letterSpacing: '3px',
              textTransform: 'uppercase', color: '#D4AF37',
              marginBottom: '1.5rem'
            }}>
              Contact
            </h4>
            {[
              { icon: <FiUser />, text: 'Atul Kumar', href: null },
              { icon: <FaWhatsapp />, text: '+91 82872 90014', href: 'https://wa.me/918287290014' },
              { icon: <FiPhone />, text: '+91 88743 23005', href: 'tel:+918874323005' },
              { icon: <FiMapPin />, text: 'India', href: '#' },
            ].map((c, i) => (
              <motion.a
                key={i} href={c.href || undefined}
                target={c.href && c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                whileHover={c.href ? { color: '#D4AF37', x: 3 } : {}}
                style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.82rem', color: '#666',
                  marginBottom: '14px', textDecoration: 'none',
                  transition: 'all 0.3s', cursor: c.href ? 'none' : 'default'
                }}
              >
                <span style={{ color: '#D4AF37', fontSize: '0.9rem' }}>{c.icon}</span>
                {c.text}
              </motion.a>
            ))}

            <motion.a
              href="https://wa.me/918287290014?text=Hi! I want to book a session"
              target="_blank" rel="noreferrer"
              whileHover={{ scale: 1.02 }}
              style={{
                display: 'block', marginTop: '1.5rem',
                background: 'linear-gradient(135deg, #D4AF37, #B8960C)',
                color: '#000', padding: '12px 20px',
                textDecoration: 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.78rem', letterSpacing: '1.5px',
                textTransform: 'uppercase', fontWeight: 700,
                textAlign: 'center'
              }}
            >
              Book Now on WhatsApp
            </motion.a>
          </motion.div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.2), transparent)',
          marginBottom: '2rem'
        }} />

        {/* Bottom */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: '1rem'
        }}>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.75rem', color: '#444', letterSpacing: '0.5px'
          }}>
            © 2026 Ganesh Creation. All rights reserved. Crafted with ❤️ across India.
          </div>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '0.9rem', color: '#555', fontStyle: 'italic'
          }}>
            "Every frame, a masterpiece."
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;