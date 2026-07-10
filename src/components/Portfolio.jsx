import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { portfolioImages } from '../data/data';
import { FiX, FiPlay, FiZoomIn } from 'react-icons/fi';

const categories = ['All', 'Wedding', 'Fashion', 'Corporate', 'Events'];

const PortfolioCard = ({ item, onOpen }) => {
  const videoRef = useRef(null);
  const isVideo = item.type === 'video';

  const handleEnter = () => {
    if (isVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    if (isVideo && videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onOpen(item)}
      whileHover="hover"
      style={{
        position: 'relative', marginBottom: '12px',
        overflow: 'hidden', cursor: 'none',
        display: 'inline-block', width: '100%',
        background: '#111'
      }}
    >
      {isVideo ? (
        <video
          ref={videoRef}
          src={item.url}
          muted
          loop
          playsInline
          preload="metadata"
          style={{ width: '100%', display: 'block', aspectRatio: '4/5', objectFit: 'cover' }}
        />
      ) : (
        <motion.img
          src={item.url}
          alt={item.title}
          variants={{ hover: { scale: 1.05 } }}
          transition={{ duration: 0.5 }}
          style={{ width: '100%', display: 'block', aspectRatio: '4/5', objectFit: 'cover' }}
        />
      )}

      {/* Static play badge for videos */}
      {isVideo && (
        <div style={{
          position: 'absolute', top: '14px', right: '14px',
          width: '32px', height: '32px', borderRadius: '50%',
          background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(212,175,55,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none'
        }}>
          <FiPlay size={13} color="#D4AF37" />
        </div>
      )}

      {/* Overlay */}
      <motion.div
        variants={{ hover: { opacity: 1 }, initial: { opacity: 0 } }}
        initial="initial"
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 100%)',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'flex-end', padding: '20px'
        }}
      >
        <motion.div
          variants={{ hover: { y: 0, opacity: 1 }, initial: { y: 20, opacity: 0 } }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.65rem', letterSpacing: '3px',
            textTransform: 'uppercase', color: '#D4AF37',
            marginBottom: '4px'
          }}
        >
          {item.category}
        </motion.div>
        <motion.div
          variants={{ hover: { y: 0, opacity: 1 }, initial: { y: 20, opacity: 0 } }}
          transition={{ delay: 0.05 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.1rem', color: '#FFFFFF',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}
        >
          {item.title}
          {isVideo ? <FiPlay size={18} color="#D4AF37" /> : <FiZoomIn size={18} color="#D4AF37" />}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const Portfolio = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === 'All'
    ? portfolioImages
    : portfolioImages.filter(item => item.category === active);

  return (
    <section id="portfolio" ref={ref} style={{
      padding: '120px 5%', background: '#0A0A0A',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-subtitle"
          >
            Our Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Visual <span>Stories</span>
          </motion.h2>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          style={{
            display: 'flex', justifyContent: 'center',
            gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap'
          }}
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: active === cat ? 'linear-gradient(135deg, #D4AF37, #B8960C)' : 'transparent',
                border: `1px solid ${active === cat ? '#D4AF37' : 'rgba(212,175,55,0.3)'}`,
                color: active === cat ? '#000' : '#888',
                padding: '8px 24px', cursor: 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.75rem', letterSpacing: '2px',
                textTransform: 'uppercase', transition: 'all 0.3s'
              }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <LayoutGroup>
          <motion.div
            layout
            style={{ columns: '3', columnGap: '12px' }}
            className="portfolio-grid"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <PortfolioCard key={item.id} item={item} onOpen={setLightbox} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(0,0,0,0.95)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '5%'
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '900px', maxHeight: '88vh', width: '100%' }}
            >
              {lightbox.type === 'video' ? (
                <video
                  src={lightbox.url}
                  controls
                  autoPlay
                  playsInline
                  style={{
                    width: '100%', maxHeight: '88vh',
                    objectFit: 'contain', display: 'block',
                    margin: '0 auto', background: '#000'
                  }}
                />
              ) : (
                <img
                  src={lightbox.url}
                  alt={lightbox.title}
                  style={{
                    width: '100%', maxHeight: '88vh',
                    objectFit: 'contain', display: 'block',
                    margin: '0 auto'
                  }}
                />
              )}

              <div style={{
                position: 'absolute', bottom: lightbox.type === 'video' ? '46px' : 0, left: 0, right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                padding: '2rem 1.5rem 1.5rem', pointerEvents: 'none'
              }}>
                <div style={{ color: '#D4AF37', fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '4px' }}>{lightbox.category}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#FFFFFF' }}>{lightbox.title}</div>
              </div>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={() => setLightbox(null)}
                style={{
                  position: 'absolute', top: '-15px', right: '-15px',
                  background: '#D4AF37', border: 'none',
                  width: '40px', height: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'none'
                }}
              >
                <FiX color="#000" size={20} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .portfolio-grid { columns: 2 !important; }
        }
        @media (max-width: 480px) {
          .portfolio-grid { columns: 1 !important; }
        }
      `}</style>
    </section>
  );
};

export default Portfolio;