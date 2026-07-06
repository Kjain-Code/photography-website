import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import Equipment from './components/Equipment';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SocialSidebar from './components/SocialSidebar';
import Loader from './components/Loader';
import './styles/globals.css';

function App() {
  const [loading, setLoading] = useState(true);
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  // Custom Cursor
  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      if (followerRef.current) {
        setTimeout(() => {
          if (followerRef.current) {
            followerRef.current.style.left = `${e.clientX}px`;
            followerRef.current.style.top = `${e.clientY}px`;
          }
        }, 80);
      }
    };

    const growCursor = () => {
      if (followerRef.current) {
        followerRef.current.style.width = '60px';
        followerRef.current.style.height = '60px';
        followerRef.current.style.borderColor = 'rgba(212,175,55,0.8)';
      }
    };

    const shrinkCursor = () => {
      if (followerRef.current) {
        followerRef.current.style.width = '35px';
        followerRef.current.style.height = '35px';
        followerRef.current.style.borderColor = 'rgba(212,175,55,0.6)';
      }
    };

    document.addEventListener('mousemove', moveCursor);

    const clickables = document.querySelectorAll('a, button, [style*="cursor: none"]');
    clickables.forEach(el => {
      el.addEventListener('mouseenter', growCursor);
      el.addEventListener('mouseleave', shrinkCursor);
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
    };
  }, [loading]);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {!loading && (
        <>
          {/* Custom Cursor */}
          <div ref={cursorRef} className="cursor"
            style={{ transform: 'translate(-50%, -50%)' }}
          />
          <div ref={followerRef} className="cursor-follower"
            style={{ transform: 'translate(-50%, -50%)' }}
          />

          {/* Noise */}
          <div className="noise-overlay" />

          <Navbar />
          <SocialSidebar />
          <main>
            <Hero />
            <Stats />
            <About />
            <Services />
            <Portfolio />
            <Team />
            <Equipment />
            <Testimonials />
          </main>
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </>
  );
}

export default App;