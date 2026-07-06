import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 600);
          }, 200);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0, background: '#0A0A0A',
            zIndex: 99999, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center'
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '3rem',
              fontWeight: 700,
              color: '#D4AF37',
              letterSpacing: '2px'
            }}>
              LENS
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem',
              letterSpacing: '8px',
              color: '#888',
              textTransform: 'uppercase',
              marginTop: '4px'
            }}>
              STUDIOS INDIA
            </div>
          </motion.div>

          {/* Progress */}
          <div style={{ width: '300px', position: 'relative' }}>
            <div style={{
              width: '100%', height: '1px',
              background: '#222', position: 'relative', overflow: 'hidden'
            }}>
              <motion.div
                style={{
                  position: 'absolute', top: 0, left: 0,
                  height: '100%',
                  background: 'linear-gradient(90deg, #D4AF37, #F0D060)',
                  width: `${count}%`,
                  boxShadow: '0 0 10px rgba(212,175,55,0.8)'
                }}
              />
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              marginTop: '12px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem',
              color: '#555'
            }}>
              <span>Loading Experience</span>
              <span style={{ color: '#D4AF37' }}>{count}%</span>
            </div>
          </div>

          {/* Ambient circles */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: `${200 + i * 150}px`,
                height: `${200 + i * 150}px`,
                borderRadius: '50%',
                border: '1px solid rgba(212,175,55,0.05)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)'
              }}
              animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;