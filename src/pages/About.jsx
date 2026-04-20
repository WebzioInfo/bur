import React, { useEffect } from 'react';
import PageTransition from '../components/PageTransition';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div className="section-minimal pt-32 min-h-screen flex flex-col items-center">
        <div className="container text-center max-w-4xl mx-auto" style={{ marginTop: '6rem' }}>
          <h1 className="text-huge font-extrabold mb-8" style={{ color: 'white' }}>
            Who We Are.<br/>
            <span className="text-gold">Our Mission.</span>
          </h1>
          <p className="text-xl mb-12 leading-relaxed text-secondary" style={{ color: 'var(--text-secondary)' }}>
            We are a collective of digital growth architects. After spending years navigating the noise of traditional job hunting, algorithmic marketplaces, and ineffective content strategies, we engineered a superior methodology. Brand U Right was founded to give ambitious professionals the exact frameworks needed to bypass gatekeepers and command massive authority online.
          </p>
          <div className="glass-panel text-left p-12" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '3rem' }}>
              <h2 className="text-3xl font-bold mb-6 text-white">Our Core Philosophy</h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
                  <li><strong className="text-white">Authority Over Attention:</strong> We don't chase viral trends. We build concrete leverage.</li>
                  <li><strong className="text-white">Systems Over Scraps:</strong> We design inbound flow so you never have to cold pitch again.</li>
                  <li><strong className="text-white">Premium By Default:</strong> Everything we architect is designed to attract the top 1% of the market.</li>
              </ul>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default About;
