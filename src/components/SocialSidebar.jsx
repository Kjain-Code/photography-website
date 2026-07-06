import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const socials = [
  { icon: <FiInstagram />, href: 'https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr', label: 'Instagram' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/918287290014', label: 'WhatsApp' }
];

const SocialSidebar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2 }}
      style={{
        position: 'fixed', left: '20px', top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '1rem',
        zIndex: 500
      }}
      className="social-sidebar"
    >
      <div style={{
        width: '1px', height: '50px',
        background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.4))'
      }} />

      {socials.map((social, i) => (
        <motion.a
          key={i}
          href={social.href}
          target="_blank" rel="noreferrer"
          title={social.label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2 + i * 0.1 }}
          whileHover={{ scale: 1.15, borderColor: '#D4AF37', color: '#D4AF37' }}
          style={{
            width: '38px', height: '38px', borderRadius: '50%',
            border: '1px solid rgba(212,175,55,0.35)',
            background: 'rgba(255,255,255,0.04)',
            color: '#CCCCCC', fontSize: '1.05rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s'
          }}
        >
          {social.icon}
        </motion.a>
      ))}

      <div style={{
        width: '1px', height: '50px',
        background: 'linear-gradient(to top, transparent, rgba(212,175,55,0.4))'
      }} />

      <motion.div
        animate={{ opacity: [0.4, 0.85, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.6rem', letterSpacing: '3px',
          textTransform: 'uppercase', color: '#AAAAAA',
          writingMode: 'vertical-rl', marginTop: '8px'
        }}
      >
        Follow Us
      </motion.div>
    </motion.div>
  );
};

export default SocialSidebar;