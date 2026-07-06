import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiInstagram } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const navLinks = ['Home', 'About', 'Services', 'Portfolio', 'Team', 'Equipment', 'Contact'];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background scroll while the full-screen menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Fix: close the menu FIRST, then scroll once it's fully gone.
  // Previously scrollIntoView fired while the menu overlay was still
  // animating shut, which is why it looked like scrolling wasn't working.
  const scrollTo = (id) => {
    const doScroll = () => {
      const el = document.getElementById(id.toLowerCase());
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    if (menuOpen) {
      setMenuOpen(false);
      setTimeout(doScroll, 650); // matches the exit animation duration
    } else {
      doScroll();
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '16px 40px' : '24px 40px',
          background: scrolled
            ? 'rgba(10,10,10,0.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,175,55,0.1)' : 'none',
          transition: 'all 0.4s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={() => scrollTo('home')}
          style={{ cursor: 'none' }}
        >
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.7rem', fontWeight: 800,
            color: '#D4AF37', letterSpacing: '2px'
          }}>
            GANESH
          </div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.55rem', letterSpacing: '6px',
            color: '#888', textTransform: 'uppercase', marginTop: '-2px'
          }}>
            CREATION
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div style={{
          display: 'flex', gap: '2.5rem', alignItems: 'center'
        }} className="desktop-nav">
          {navLinks.map((link, i) => (
            <motion.button
              key={link}
              onClick={() => scrollTo(link)}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.5 }}
              whileHover={{ color: '#D4AF37' }}
              style={{
                background: 'none', border: 'none',
                color: '#CCC', fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem', letterSpacing: '1.5px',
                textTransform: 'uppercase', cursor: 'none',
                transition: 'color 0.3s'
              }}
            >
              {link}
            </motion.button>
          ))}
        </div>

        {/* Right Side — hamburger only shows on mobile now (see style block below) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <motion.button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            whileHover={{ scale: 1.1 }}
            style={{
              background: 'none', border: '1px solid rgba(212,175,55,0.3)',
              color: '#D4AF37', width: '40px', height: '40px',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '5px', cursor: 'none', padding: '8px'
            }}
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                animate={{
                  rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
                  y: menuOpen && i === 0 ? 6 : menuOpen && i === 2 ? -6 : 0,
                  opacity: menuOpen && i === 1 ? 0 : 1,
                  width: i === 1 ? (menuOpen ? '18px' : '12px') : '18px'
                }}
                style={{
                  display: 'block', height: '1.5px',
                  background: '#D4AF37', transformOrigin: 'center'
                }}
              />
            ))}
          </motion.button>
        </div>
      </motion.nav>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 60px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 60px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 60px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 999,
              background: '#0D0D0D',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '1.5rem'
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 + 0.2 }}
                onClick={() => scrollTo(link)}
                whileHover={{ x: 20, color: '#D4AF37' }}
                style={{
                  background: 'none', border: 'none',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  color: '#FFFFFF', cursor: 'none',
                  letterSpacing: '2px'
                }}
              >
                {link}
              </motion.button>
            ))}

            {/* Social in menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}
            >
              {[
                { icon: <FiInstagram />, href: 'https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr' },
                { icon: <FaWhatsapp />, href: 'https://wa.me/918287290014' }
              ].map((s, i) => (
                <motion.a
                  key={i} href={s.href} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.2, color: '#D4AF37' }}
                  style={{ color: '#888', fontSize: '1.5rem' }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;