import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../components/Button';
import { Target, CheckCircle, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const navigate = useNavigate();
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fade-up", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.1
      });

      const reveals = gsap.utils.toArray('.scroll-fade-up');
      reveals.forEach(el => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%'
          }
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div className="home-container" ref={mainRef} style={{ marginTop: '6rem' }}>
        
        {/* HERO SECTION - EXACT COPY OF SCREENSHOT */}
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden" id="home">
          <div className="container relative z-10 w-full text-center">
            
            <h1 className="hero-title fade-up">
              Build Your Personal Brand & <br/>
              <span className="text-gold">Income Online</span>
            </h1>
            
            <p className="hero-subtitle mb-12 fade-up max-w-3xl mx-auto">
              Helping creators, freelancers & founders grow using LinkedIn, digital <br/> marketing & community systems.
            </p>

            <div className="flex-center gap-6 fade-up" style={{ marginTop: '3rem', paddingBottom: '8rem' }}>
              <Button variant="primary" onClick={() => window.location.href = '#book'}>
                Book Your Free Growth Call
              </Button>
              <Button variant="secondary" onClick={() => navigate('/programs')}>
                Start Your Growth Journey
              </Button>
            </div>

          </div>
        </section>

        {/* STATS SECTION */}
        <section className="section-minimal" id="about" style={{ backgroundColor: '#0a0f18', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div className="scroll-fade-up">
                <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem' }}>
                  Stop Guessing. <br/>
                  <span className="text-gold">Start Scaling.</span>
                </h2>
                <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                  We didn't start as mentors. We spent years in the trenches testing, breaking, and optimizing systems until we found the absolute truth of online growth.
                </p>
                <div style={{ display: 'flex', gap: '3rem', marginTop: '3rem' }}>
                  <div>
                    <h3 style={{ fontSize: '3rem', fontWeight: 800, color: 'white', marginBottom: '0.5rem' }}>500<span className="text-gold">+</span></h3>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Alumni</p>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '3rem', fontWeight: 800, color: 'white', marginBottom: '0.5rem' }}>$10<span style={{ color: 'var(--accent-blue)' }}>M</span></h3>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Revenue</p>
                  </div>
                </div>
              </div>
              
              <div className="glass-panel text-center scroll-fade-up" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: 'none', boxShadow: 'none' }}>
                <Target size={120} style={{ margin: '0 auto', color: 'var(--accent-blue)', opacity: 0.5, marginBottom: '1.5rem' }} strokeWidth={1} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>The Unfair Advantage</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Common advice leads to common results. If you want top 1% outcomes, you need our proven architecture.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMS PREVIEW SECTION */}
        <section className="section-minimal" id="programs">
          <div className="container text-center">
            <h2 className="text-5xl font-extrabold mb-16 scroll-fade-up">Choose Your <span className="text-gold">Path.</span></h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }} className="scroll-fade-up">
              {[
                {name: 'LinkedIn Authority', path: '/programs/brand'},
                {name: 'High-Ticket Careers', path: '/programs/job'},
                {name: 'Sovereign Income', path: '/programs/freelance'},
                {name: 'Founder Scale', path: '/programs/founder'}
              ].map(path => (
                  <div key={path.name} onClick={() => navigate(path.path)} className="glass-panel cursor-pointer hover:border-gold-colors bg-white/5 p-8 text-left group" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                    <h3 className="text-xl font-bold mb-4" style={{ transition: 'color 0.3s' }}>{path.name}</h3>
                    <ArrowRight className="text-secondary" />
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARISON SECTION */}
        <section className="section-minimal" id="results" style={{ backgroundColor: '#0a0f18' }}>
          <div className="container">
            <div className="grid-2">
              <div className="scroll-fade-up">
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2.5rem', color: 'rgba(255,255,255,0.5)' }}>The Ordinary Path</h2>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.125rem', color: 'var(--text-secondary)', listStyle: 'none' }}>
                  <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}><span style={{ color: '#ef4444', fontWeight: 700, opacity: 0.5 }}>✕</span> Applying to 100s of jobs and getting ghosted.</li>
                  <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}><span style={{ color: '#ef4444', fontWeight: 700, opacity: 0.5 }}>✕</span> Competing on Upwork for cheap scraps.</li>
                  <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}><span style={{ color: '#ef4444', fontWeight: 700, opacity: 0.5 }}>✕</span> Posting on LinkedIn to 5 likes and 0 leads.</li>
                </ul>
              </div>
              
              <div className="glass-panel scroll-fade-up" style={{ backgroundColor: 'rgba(2,132,199,0.05)', border: '1px solid rgba(2,132,199,0.2)' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2.5rem', color: 'white' }}>The <span className="text-gold">BRAND U RIGHT</span> Path</h2>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.125rem', color: 'white', listStyle: 'none' }}>
                  <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle className="text-gold" size={24} /> Recruiters hunting YOU down for elite roles.</li>
                  <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle className="text-gold" size={24} /> Closing high-ticket global clients on demand.</li>
                  <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle className="text-gold" size={24} /> Generating inbound premium leads weekly.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="section-minimal text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container scroll-fade-up">
            <h2 className="text-huge" style={{ fontWeight: 800, marginBottom: '2rem' }}>
              Ready to <br/> <span className="text-gold">Build an Empire?</span>
            </h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '42rem', marginLeft: 'auto', marginRight: 'auto' }}>
              The next cohort is filling up fast. Stop trading time for pennies. Start building a system that scales globally.
            </p>
            <Button variant="primary" onClick={() => window.location.href = '#book'}>
              Book Your Free Growth Call
            </Button>
          </div>
        </section>
        
      </div>
    </PageTransition>
  );
};

export default Home;
