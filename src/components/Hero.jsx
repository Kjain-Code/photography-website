import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

import img1 from '../assets/portfolio/images/1.jpeg';
import img2 from '../assets/portfolio/images/2.jpeg';
import img3 from '../assets/portfolio/images/3.jpeg';
import img4 from '../assets/portfolio/images/4.jpeg';
import img5 from '../assets/portfolio/images/5.jpeg';
import img6 from '../assets/portfolio/images/6.jpeg';

const slides = [
  { url: img1, tag: "Wedding Films" },
  { url: img2, tag: "Fashion Photography" },
  { url: img3, tag: "Destination Weddings" },
  { url: img4, tag: "Cinematic Moments" },
  { url: img5, tag: "Candid Frames" },
  { url: img6, tag: "Real Stories" }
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
      position: 'relative', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      paddingTop: '110px', paddingBottom: '60px'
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
            padding: '6px 20px', marginBottom: '1.5rem',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.75rem', letterSpacing: '3px',
            textTransform: 'uppercase', color: '#D4AF37'
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#D4AF37', display: 'inline-block' }} />
          {slides[current].tag} — Pan India
        </motion.div>

        {/* Main Heading */}
        <div style={{ overflow: 'hidden', marginBottom: '0.3rem' }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 5.5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.05,
              color: '#FFFFFF', letterSpacing: '-1px'
            }}
          >
            We Don't Just
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '0.6rem' }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 5.5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.05,
              color: '#D4AF37', fontStyle: 'italic',
              letterSpacing: '-1px'
            }}
          >
            Click Photos
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 5.5vw, 4.5rem)',
              fontWeight: 800, lineHeight: 1.05,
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
            fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
            color: 'rgba(255,255,255,0.6)', lineHeight: 1.75,
            maxWidth: '600px', margin: '0 auto 2rem',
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
            href="https://wa.me/918874323005"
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

        {/* Pan India Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            marginTop: '1.6rem',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.72rem', letterSpacing: '1.5px',
            textTransform: 'uppercase', color: '#999'
          }}
        >
          <FiMapPin color="#D4AF37" size={13} />
          Available Pan India — Every City &amp; Town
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