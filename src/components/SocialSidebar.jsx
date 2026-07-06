import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiYoutube, FiFacebook } from 'react-icons/fi';
import { FaWhatsapp, FaPinterest } from 'react-icons/fa';

const socials = [
  { icon: <FiInstagram />, href: 'https://instagram.com', label: 'Instagram' },
  { icon: <FiYoutube />, href: 'https://youtube.com', label: 'YouTube' },
  { icon: <FiFacebook />, href: 'https://facebook.com', label: 'Facebook' },
  { icon: <FaPinterest />, href: 'https://pinterest.com', label: 'Pinterest' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/919876543210', label: 'WhatsApp' }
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
          whileHover={{ scale: 1.2, color: '#D4AF37', x: 3 }}
          style={{
            color: '#444', fontSize: '1rem',
            display: 'flex', alignItems: 'center',
            transition: 'color 0.3s'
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
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.55rem', letterSpacing: '3px',
          textTransform: 'uppercase', color: '#444',
          writingMode: 'vertical-rl', marginTop: '8px'
        }}
      >
        Follow Us
      </motion.div>
    </motion.div>
  );
};

export default SocialSidebar;