import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const statsData = [
  { end: 500, suffix: '+', label: 'Projects Done' },
  { end: 50, suffix: '+', label: 'Cities & Towns Covered' },
  { end: 8, suffix: '+', label: 'Years Experience' },
  { end: 200, suffix: '+', label: 'Happy Clients' }
];

const Counter = ({ end, suffix, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, end]);

  return <span>{count}{suffix}</span>;
};

const Stats = () => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section ref={ref} style={{
      background: '#0A0A0A',
      borderTop: '1px solid rgba(212,175,55,0.12)',
      borderBottom: '1px solid rgba(212,175,55,0.12)',
      padding: '70px 5%',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* soft glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1.5rem', position: 'relative', zIndex: 1
      }} className="stats-grid">
        {statsData.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.12, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            whileHover={{ y: -6, borderColor: 'rgba(212,175,55,0.5)' }}
            style={{
              textAlign: 'center', padding: '1.8rem 1rem',
              border: '1px solid rgba(212,175,55,0.15)',
              background: 'rgba(212,175,55,0.03)',
              transition: 'border-color 0.3s'
            }}
          >
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#D4AF37',
              lineHeight: 1
            }}>
              <Counter end={stat.end} suffix={stat.suffix} inView={inView} />
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.72rem', letterSpacing: '2px',
              textTransform: 'uppercase', color: '#888', marginTop: '10px'
            }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
};

export default Stats;