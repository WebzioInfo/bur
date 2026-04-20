import React, { useEffect, useRef } from 'react';
import { ShieldCheck, Target, Hexagon } from 'lucide-react';
import Button from '../components/Button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageTransition from '../components/PageTransition';

gsap.registerPlugin(ScrollTrigger);

const System = () => {
  const mainRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray('.fade-up');
      reveals.forEach(el => {
        gsap.from(el, {
          y: 30, opacity: 0, duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' }
        });
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: 'Phase I',
      title: 'Architect The Foundation',
      desc: 'We define the absolute core of your positioning. Finding the exact intersection of your expertise, market demand, and distinctive advantage. This establishes quiet authority instantly.',
      features: ['Niche Definition', 'Target Profiling', 'Unique Value Architecture']
    },
    {
      num: 'Phase II',
      title: 'Systematize Reach',
      desc: 'Moving away from sporadic inspiration, we implement a data-driven content and distribution engine. We build systems that organically attract high-tier networks while you focus on delivery.',
      features: ['Content Workflows', 'Distribution Modeling', 'Inbound Magnetism']
    },
    {
      num: 'Phase III',
      title: 'Monetization Protocols',
      desc: 'Attention alone is insufficient. We design elegant, high-conversion acquisition pathways that filter out noise and connect you directly with enterprise or high-ticket decision-makers.',
      features: ['Premium Offer Creation', 'Understated Sales Psychology', 'Frictionless Conversion']
    }
  ];

  return (
    <PageTransition>
      <div className="section-minimal pt-32" ref={mainRef}>
        <div className="container" style={{ marginTop: '6rem' }}>
          
          <div className="mb-32 fade-up max-w-4xl">
             <p className="text-secondary tracking-widest uppercase text-xs mb-4">Methodology</p>
             <h1 className="text-huge font-light mb-6">
               The Operating <br/> <span>Framework.</span>
             </h1>
             <p className="text-xl text-secondary font-light max-w-2xl leading-relaxed">
               A highly structured, sequential methodology for building digital empires without compromising personal integrity or brand elegance.
             </p>
          </div>

          <div className="flex flex-col gap-24 relative">
             <div className="absolute left-[3rem] top-0 bottom-0 w-px bg-border-color hidden md:block"></div>
             
             {steps.map((step, i) => (
                <div key={i} className="fade-up grid-2 items-start relative gap-12 md:gap-32">
                   
                   <div className="hidden md:flex absolute -left-[2.1rem] top-2 z-10 w-4 h-4 bg-bg-primary border border-border-color rounded-full"></div>

                   <div className="md:pl-20">
                      <p className="font-light text-secondary tracking-widest uppercase text-sm mb-4">{step.num}</p>
                      <h2 className="text-4xl font-light mb-6">{step.title}</h2>
                      <p className="text-lg font-light text-secondary leading-relaxed mb-8">
                         {step.desc}
                      </p>
                      <div className="flex flex-col gap-4">
                         {step.features.map(f => (
                            <div key={f} className="flex items-center gap-3">
                               <Hexagon size={14} className="text-secondary" strokeWidth={1}/>
                               <span className="font-light">{f}</span>
                            </div>
                         ))}
                      </div>
                   </div>

                   <div className="glass-panel aspect-square flex-center border-none shadow-none md:p-12 relative overflow-hidden bg-bg-secondary w-full max-w-[400px]">
                       <div className="absolute inset-0 noise-overlay"></div>
                       <Target strokeWidth={0.5} size={150} className="text-secondary opacity-20 relative z-10"/>
                   </div>
                </div>
             ))}
          </div>

          <div className="mt-40 pt-20 border-t border-border-color fade-up max-w-2xl mx-auto text-center">
             <h2 className="text-4xl font-light mb-6">Deploy The System</h2>
             <p className="text-lg text-secondary font-light mb-10">
                Stop guessing. Follow the blueprint trusted by industry leaders to command attention and scale revenue.
             </p>
             <Button variant="primary" onClick={() => window.location.href = '/programs'}>
                Explore Applications
             </Button>
          </div>

        </div>
      </div>
    </PageTransition>
  );
};

export default System;
