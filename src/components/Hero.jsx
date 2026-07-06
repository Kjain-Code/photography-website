import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const slides = [
  {
    url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&h=1080&fit=crop",
    tag: "Wedding Films",
    location: "Udaipur, Rajasthan"
  },
  {
    url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop",
    tag: "Fashion Photography",
    location: "Mumbai, Maharashtra"
  },
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&h=1080&fit=crop",
    tag: "Destination Weddings",
    location: "Goa"
  },
  {
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1920&h=1080&fit=crop",
    tag: "Cinematic Moments",
    location: "Kerala Backwaters"
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" style={{
      position: 'relative', height: '100vh',
      overflow: 'hidden', display: 'flex',
      alignItems: 'center', justifyContent: 'center'
    }}>
      {/* Background Slides */}
      {slides.map((slide, i) => (
        <motion.div
          key={i}
          animate={{ opacity: i === current ? 1 : 0, scale: i === current ? 1 : 1.05 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${slide.url})`,
            backgroundSize: 'cover', backgroundPosition: 'center'
          }}
        />
      ))}

      {/* Overlays */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 100%)'
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, #0A0A0A 0%, transparent 40%)'
      }} />

      {/* Grid Lines */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />

      {/* Content */}
      <motion.div style={{ y, opacity, position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 20px', maxWidth: '1000px' }}>
        {/* Tag */}
        <motion.div
          key={`tag-${current}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)',
            padding: '6px 20px', marginBottom: '2rem',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.75rem', letterSpacing: '3px',
            textTransform: 'uppercase', color: '#D4AF37'
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#D4AF37', display: 'inline-block' }} />
          {slides[current].tag} — {slides[current].location}
        </motion.div>

        {/* Main Heading */}
        <div style={{ overflow: 'hidden', marginBottom: '0.5rem' }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              fontWeight: 800, lineHeight: 0.95,
              color: '#FFFFFF', letterSpacing: '-1px'
            }}
          >
            We Don't Just
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '1rem' }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              fontWeight: 800, lineHeight: 0.95,
              color: '#D4AF37', fontStyle: 'italic',
              letterSpacing: '-1px'
            }}
          >
            Click Photos
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '2rem' }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              fontWeight: 800, lineHeight: 0.95,
              color: '#FFFFFF', letterSpacing: '-1px'
            }}
          >
            We Craft Memories
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
            color: 'rgba(255,255,255,0.6)', lineHeight: 1.8,
            maxWidth: '600px', margin: '0 auto 2.5rem',
            letterSpacing: '0.5px'
          }}
        >
          Premium photography & cinematography across India. Weddings, fashion, corporate — we capture every emotion with cinematic artistry.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="https://wa.me/919876543210"
            target="_blank" rel="noreferrer"
            className="btn-gold"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
          >
            <FaWhatsapp size={16} /> Book A Session
          </a>
          <button
            className="btn-outline"
            onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}
          >
            View Our Work
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            display: 'flex', gap: '3rem', justifyContent: 'center',
            marginTop: '4rem', flexWrap: 'wrap'
          }}
        >
          {[
            { num: '500+', label: 'Projects Done' },
            { num: '50+', label: 'Cities Covered' },
            { num: '8+', label: 'Years Experience' },
            { num: '200+', label: 'Happy Couples' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '2rem', fontWeight: 700, color: '#D4AF37'
              }}>
                {stat.num}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.7rem', letterSpacing: '2px',
                textTransform: 'uppercase', color: '#666',
                marginTop: '4px'
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Slide Indicators */}
      <div style={{
        position: 'absolute', bottom: '40px', left: '50%',
        transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 2
      }}>
        {slides.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setCurrent(i)}
            animate={{ width: i === current ? '32px' : '8px', background: i === current ? '#D4AF37' : '#444' }}
            style={{
              height: '3px', border: 'none', cursor: 'none',
              borderRadius: '2px', transition: 'background 0.3s'
            }}
          />
        ))}
      </div>

      {/* Scroll Down */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute', bottom: '40px', right: '40px',
          zIndex: 2, display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '8px'
        }}
      >
        <span style={{
          fontFamily: "'Inter', sans-serif", fontSize: '0.6rem',
          letterSpacing: '3px', textTransform: 'uppercase', color: '#555',
          writingMode: 'vertical-rl'
        }}>Scroll</span>
        <FiArrowDown color="#D4AF37" size={16} />
      </motion.div>
    </section>
  );
};

export default Hero;