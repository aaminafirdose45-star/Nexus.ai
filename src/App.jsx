import { useEffect } from 'react';
import AnimatedBackground from './components/AnimatedBackground.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import BentoAccordion from './components/BentoAccordion.jsx';
import Pricing from './components/Pricing.jsx';
import SocialProof from './components/SocialProof.jsx';
import Footer from './components/Footer.jsx';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  });
}

export default function App() {
  useReveal();

  return (
    <>
      {/* Animated background — fixed, behind everything */}
      <AnimatedBackground />

      {/* Page loader */}
      <div id="loader" aria-hidden="true">
        <div>
          <div style={{fontFamily:'JetBrains Mono,monospace',fontSize:'12px',letterSpacing:'3px',color:'rgba(255,200,1,0.6)',marginBottom:'16px',textAlign:'center'}}>NEXUS AI</div>
          <div className="loader-bar" />
        </div>
      </div>

      <Navbar />
      <main id="main-content" style={{position:'relative',zIndex:1}}>
        <Hero />
        <BentoAccordion />
        <SocialProof />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
