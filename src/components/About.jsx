import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCamera, FiMapPin, FiAward, FiHeart } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  const highlights = [
    { icon: <FiCamera />, text: 'Premium Equipment' },
    { icon: <FiMapPin />, text: 'Pan India Coverage' },
    { icon: <FiAward />, text: 'Award Winning' },
    { icon: <FiHeart />, text: '500+ Happy Clients' }
  ];

  return (
    <section id="about" ref={ref} style={{
      padding: '120px 5%', background: '#0D0D0D',
      position: 'relative'
    }}>
      {/* Background Gold Accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '40%', height: '100%',
        background: 'radial-gradient(ellipse at right center, rgba(212,175,55,0.04) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1300px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '6rem', alignItems: 'center'
      }} className="about-grid">
        {/* Left - Images */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{ position: 'relative', paddingBottom: '30px', paddingRight: '30px' }}
        >
          {/* Decorative offset frame behind images */}
          <div style={{
            position: 'absolute', top: '24px', left: '-24px',
            width: '100%', height: '100%',
            border: '1.5px solid rgba(212,175,55,0.3)',
            pointerEvents: 'none'
          }} />

          <div style={{
            width: '100%', aspectRatio: '4/5',
            backgroundColor: '#1A1A1A',
            backgroundImage: "url('https://images.unsplash.com/photo-1551854838-212c9a5f380a?w=800&h=1000&fit=crop')",
            backgroundSize: 'cover', backgroundPosition: 'center',
            border: '1px solid rgba(212,175,55,0.15)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
            position: 'relative', zIndex: 1
          }} />

          {/* Floating second image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            style={{
              position: 'absolute', bottom: '0px', right: '0px',
              width: '55%', aspectRatio: '1',
              backgroundColor: '#1A1A1A',
              backgroundImage: "url('https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=400&fit=crop')",
              backgroundSize: 'cover', backgroundPosition: 'center',
              border: '5px solid #0D0D0D',
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
              zIndex: 2, transition: 'transform 0.4s ease'
            }}
          />

          {/* Experience Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6, type: 'spring' }}
            style={{
              position: 'absolute', top: '0px', left: '-44px',
              background: 'linear-gradient(135deg, #D4AF37, #B8960C)',
              padding: '20px', textAlign: 'center',
              boxShadow: '0 15px 40px rgba(212,175,55,0.35)',
              zIndex: 3
            }}
          >
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '2.5rem', fontWeight: 800, color: '#000',
              lineHeight: 1
            }}>8+</div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.6rem', letterSpacing: '2px',
              textTransform: 'uppercase', color: '#000', marginTop: '4px'
            }}>Years of Excellence</div>
          </motion.div>
        </motion.div>

        {/* Right - Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="section-subtitle">Our Story</div>
          <h2 className="section-title">
            Capturing India's<br />
            Most <span>Beautiful</span><br />
            Moments
          </h2>
          <div className="gold-line" />

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1rem', color: '#999', lineHeight: 1.9,
            marginBottom: '1.5rem'
          }}>
            Born from a passion for storytelling, <strong style={{ color: '#CCC', fontWeight: 600 }}>Ganesh Creation</strong> has been redefining visual artistry since 2016. We believe every frame is a canvas and every moment deserves to be eternalized.
          </p>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1rem', color: '#999', lineHeight: 1.9,
            marginBottom: '2.5rem'
          }}>
            From the royal palaces of Rajasthan to the misty hills of Himachal, from Mumbai's urban energy to Kerala's timeless beauty — our team travels across every city and town in India to bring your vision to life with premium equipment and unmatched creativity.
          </p>

          {/* Highlights */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '1rem', marginBottom: '2.5rem'
          }}>
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ borderColor: 'rgba(212,175,55,0.4)', background: 'rgba(212,175,55,0.08)' }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  background: 'rgba(212,175,55,0.05)',
                  border: '1px solid rgba(212,175,55,0.1)',
                  padding: '16px', transition: 'all 0.3s'
                }}
              >
                <span style={{ color: '#D4AF37', fontSize: '1.1rem' }}>{h.icon}</span>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem', color: '#CCC', fontWeight: 500
                }}>{h.text}</span>
              </motion.div>
            ))}
          </div>

          <a href="https://wa.me/918287290014" target="_blank" rel="noreferrer" className="btn-gold" style={{ textDecoration: 'none' }}>
            Let's Create Together
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 4rem !important; }
        }
      `}</style>
    </section>
  );
};

export default About;