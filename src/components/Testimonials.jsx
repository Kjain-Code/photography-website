import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { testimonials } from '../data/data';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Testimonials = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} style={{
      padding: '120px 5%',
      background: 'linear-gradient(135deg, #0A0A0A 0%, #111111 100%)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Quote decoration */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: "'Playfair Display', serif",
        fontSize: '30rem', lineHeight: 1, color: 'rgba(212,175,55,0.02)',
        fontWeight: 900, pointerEvents: 'none', userSelect: 'none'
      }}>
        "
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="section-subtitle"
        >
          Client Love
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="section-title"
          style={{ marginBottom: '4rem' }}
        >
          What They <span>Say</span>
        </motion.h2>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            {/* Stars */}
            <div style={{ marginBottom: '2rem' }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: '#D4AF37', fontSize: '1.2rem', marginRight: '4px' }}>★</span>
              ))}
            </div>

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
              color: '#FFFFFF', fontStyle: 'italic',
              lineHeight: 1.7, marginBottom: '3rem',
              fontWeight: 300
            }}>
              "{testimonials[current].text}"
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <img
                src={testimonials[current].image}
                alt={testimonials[current].name}
                style={{
                  width: '55px', height: '55px',
                  borderRadius: '50%', objectFit: 'cover',
                  border: '2px solid rgba(212,175,55,0.4)'
                }}
              />
              <div style={{ textAlign: 'left' }}>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF'
                }}>
                  {testimonials[current].name}
                </div>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.75rem', color: '#D4AF37',
                  letterSpacing: '1px'
                }}>
                  {testimonials[current].event}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '3rem' }}>
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length)}
            style={{
              background: 'transparent', border: '1px solid rgba(212,175,55,0.3)',
              color: '#D4AF37', width: '42px', height: '42px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'none'
            }}
          >
            <FiChevronLeft size={18} />
          </motion.button>

          {testimonials.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setCurrent(i)}
              animate={{ scale: i === current ? 1 : 0.8, background: i === current ? '#D4AF37' : 'rgba(212,175,55,0.3)' }}
              style={{ width: '8px', height: '8px', borderRadius: '50%', border: 'none', cursor: 'none' }}
            />
          ))}

          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => setCurrent(prev => (prev + 1) % testimonials.length)}
            style={{
              background: 'transparent', border: '1px solid rgba(212,175,55,0.3)',
              color: '#D4AF37', width: '42px', height: '42px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'none'
            }}
          >
            <FiChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;