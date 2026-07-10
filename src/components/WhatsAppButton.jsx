import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';

const WhatsAppButton = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const messages = [
    { text: "💍 Wedding Photography", msg: "Hi! I'm interested in Wedding Photography" },
    { text: "🎬 Videography", msg: "Hi! I'm interested in Videography services" },
    { text: "👗 Fashion Shoot", msg: "Hi! I'm interested in a Fashion/Portfolio shoot" },
    { text: "📞 General Enquiry", msg: "Hi! I'd like to know more about your services" }
  ];

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 9000 }}>
      {/* Messages Popup */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute', bottom: '70px', right: 0,
              background: '#111', border: '1px solid rgba(212,175,55,0.2)',
              borderRadius: '2px', padding: '1.5rem',
              minWidth: '280px', boxShadow: '0 20px 60px rgba(0,0,0,0.6)'
            }}
          >
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1rem', color: '#FFFFFF',
              marginBottom: '4px'
            }}>
              Chat With Us! 👋
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem', color: '#888',
              marginBottom: '1.2rem'
            }}>
              Usually replies within minutes
            </div>

            {messages.map((msg, i) => (
              <motion.a
                key={i}
                href={`https://wa.me/918874323005?text=${encodeURIComponent(msg.msg)}`}
                target="_blank" rel="noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ x: 5, color: '#D4AF37' }}
                style={{
                  display: 'block', padding: '10px 14px',
                  marginBottom: '6px',
                  background: 'rgba(212,175,55,0.05)',
                  border: '1px solid rgba(212,175,55,0.1)',
                  color: '#CCC', textDecoration: 'none',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.82rem', transition: 'all 0.3s'
                }}
              >
                {msg.text}
              </motion.a>
            ))}

            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.65rem', color: '#444',
              textAlign: 'center', marginTop: '1rem',
              letterSpacing: '1px', textTransform: 'uppercase'
            }}>
              🔒 Powered by WhatsApp
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover Tooltip */}
      <AnimatePresence>
        {hovered && !open && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute', right: '70px', top: '50%',
              transform: 'translateY(-50%)',
              background: '#111', color: '#FFFFFF',
              padding: '8px 16px', whiteSpace: 'nowrap',
              fontFamily: "'Inter', sans-serif", fontSize: '0.8rem',
              letterSpacing: '0.5px',
              border: '1px solid rgba(212,175,55,0.25)',
              borderRadius: '4px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            Chat Now 💬
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={{ rotate: open ? 0 : 0 }}
        style={{
          width: '58px', height: '58px', borderRadius: '50%',
          background: open ? '#333' : 'linear-gradient(135deg, #25D366, #128C7E)',
          border: open ? '1px solid rgba(212,175,55,0.3)' : 'none',
          color: '#FFFFFF', fontSize: '1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'none', boxShadow: open ? 'none' : '0 5px 25px rgba(37,211,102,0.4)'
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <FiX size={22} />
            </motion.div>
          ) : (
            <motion.div key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <FaWhatsapp size={26} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Pulse ring when closed */}
      {!open && (
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            border: '2px solid rgba(37,211,102,0.4)',
            pointerEvents: 'none'
          }}
        />
      )}
    </div>
  );
};

export default WhatsAppButton;