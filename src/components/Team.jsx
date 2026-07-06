import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { team } from '../data/data';
import { FiInstagram, FiMapPin } from 'react-icons/fi';

const Team = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="team" ref={ref} style={{
      padding: '120px 5%', background: '#0D0D0D',
      position: 'relative'
    }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-subtitle"
          >
            The Creators
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Meet The <span>Team</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            style={{
              fontFamily: "'Inter', sans-serif", color: '#666',
              fontSize: '1rem', maxWidth: '500px', margin: '1.5rem auto 0',
              lineHeight: 1.8
            }}
          >
            Passionate artists spread across India, united by one mission — to tell your story beautifully.
          </motion.p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem'
        }}>
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              whileHover={{ y: -10 }}
              style={{
                position: 'relative', overflow: 'hidden',
                cursor: 'none', background: '#111'
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4' }}>
                <motion.img
                  src={member.image}
                  alt={member.name}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)'
                }} />

                {/* Instagram Overlay */}
                <motion.a
                  href={member.instagram}
                  target="_blank" rel="noreferrer"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'rgba(212,175,55,0.9)',
                    width: '50px', height: '50px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: '50%'
                  }}
                >
                  <FiInstagram color="#000" size={20} />
                </motion.a>

                {/* Info */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem'
                }}>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '4px'
                  }}>
                    {member.name}
                  </h3>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.75rem', color: '#D4AF37',
                    letterSpacing: '1px', marginBottom: '8px'
                  }}>
                    {member.role}
                  </div>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '4px',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.7rem', color: '#666'
                    }}>
                      <FiMapPin size={10} />
                      {member.location}
                    </div>
                    <div style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.7rem', color: '#555',
                      background: 'rgba(212,175,55,0.1)',
                      border: '1px solid rgba(212,175,55,0.2)',
                      padding: '3px 10px'
                    }}>
                      {member.experience}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;