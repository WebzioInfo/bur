import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import PageTransition from '../components/PageTransition';

const serviceData = {
  job: {
    title: 'Executive Placement',
    subtitle: 'Bypass standard applications. Curate a magnetic profile.',
    problem: 'Relying on volume applications yields low conversion. You lack a differentiated positioning strategy that signals high value to decision-makers.',
    solution: 'We construct an undeniably premium professional identity, paired with surgical networking strategies to attract top-tier roles natively.',
    outcomes: [
      'Bespoke positioning and portfolio narrative',
      'Inbound recruitment visibility optimization',
      'High-tier decision-maker networking protocol',
      'Advanced salary negotiation frameworks'
    ]
  },
  freelance: {
    title: 'Sovereign Consultant',
    subtitle: 'Transition from marketplace commodities to exclusive advisory.',
    problem: 'Competing in algorithmic marketplaces forces a race to the bottom. Your current positioning does not warrant premium retainers.',
    solution: 'Re-align your service architecture into high-ticket advisory or specialized project delivery, marketing directly to enterprise clients.',
    outcomes: [
      'Offer structuring for high-ticket acquisition',
      'Professional rebranding for absolute authority',
      'Bespoke inbound client acquisition pipelines',
      'Premium client management & closing strategies'
    ]
  },
  brand: {
    title: 'Authority Architecture',
    subtitle: 'Construct an undeniable personal brand identity.',
    problem: 'Posting aimlessly yields superficial engagement. You lack a centralized narrative that converts attention into concrete commercial advantage.',
    solution: 'Deploy a highly structured, scalable content and brand architecture that establishes quiet authority and generates high-intent inbound demand.',
    outcomes: [
      'Comprehensive brand narrative and positioning',
      'Systematized high-leverage content creation',
      'Audience acquisition and trust-building loops',
      'Subtle, elegant monetization pathways'
    ]
  },
  founder: {
    title: 'Founder Branding',
    subtitle: 'Establish a personal moat around your commercial enterprise.',
    problem: 'Your corporate entity lacks a face, creating friction in trust and hiring. Paid acquisition is increasingly expensive and inefficient.',
    solution: 'Leverage your unique founder journey to build a massive organic audience, establishing trust at scale that trickles down to company ROI.',
    outcomes: [
      'Founder-specific narrative alignment',
      'Executive thought leadership distribution',
      'Organic talent and investor attraction networks',
      'Public building methodology for absolute trust'
    ]
  }
};

const ProgramPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = serviceData[id];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!data) {
    return (
      <PageTransition>
        <div className="flex-center min-h-screen text-white">
          <h2 className="text-4xl font-light">Pathway Unavailable.</h2>
          <Button variant="outline" onClick={() => navigate('/programs')} style={{ marginTop: '2rem' }}>
            View Programs
          </Button>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen pb-32">
        {/* Massive Editorial Hero */}
        <div className="relative pt-40 pb-20 px-6 border-b border-white/5 bg-gradient-to-b from-[#0a0f18] to-transparent">
          <div className="max-w-6xl mx-auto">
            <button className="flex items-center gap-3 text-secondary hover:text-white transition-colors mb-16 text-sm tracking-wider uppercase font-semibold" onClick={() => navigate('/programs')}>
              <ArrowLeft size={16} strokeWidth={2} /> Directory
            </button>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-8"
            >
              {data.title}.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl md:text-3xl text-gold font-light max-w-3xl"
            >
              {data.subtitle}
            </motion.p>
          </div>
        </div>

        {/* Split Layout */}
        <div className="max-w-6xl mx-auto px-6 mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Sticky Left Column */}
            <div className="lg:col-span-5 relative">
              <div className="sticky top-32">
                <h3 className="text-sm tracking-widest text-secondary uppercase font-semibold mb-6">The Current State</h3>
                <p className="text-2xl font-light text-white/50 leading-relaxed border-l-2 border-red-500/30 pl-6 border-t-0 border-r-0 border-b-0" style={{ borderLeftStyle: 'solid' }}>
                  {data.problem}
                </p>
              </div>
            </div>

            {/* Scrolling Right Column */}
            <div className="lg:col-span-7">
              <div className="mb-24">
                <h3 className="text-sm tracking-widest text-accent-blue uppercase font-semibold mb-6">The Methodology</h3>
                <p className="text-2xl font-light text-white leading-relaxed">
                  {data.solution}
                </p>
              </div>

              <div className="bg-white/5 border border-white/5 rounded-3xl p-10 mb-24">
                <h3 className="text-3xl font-bold text-white mb-10">Curriculum & Outcomes</h3>
                <div className="flex flex-col gap-6">
                  {data.outcomes.map((outcome, index) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      key={index} 
                      className="flex items-start gap-5"
                    >
                      <CheckCircle2 size={24} className="text-gold mt-1 shrink-0" />
                      <p className="text-xl text-secondary">{outcome}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="p-10 border border-white/10 rounded-3xl bg-gradient-to-br from-accent-blue/10 to-transparent">
                <h2 className="text-4xl font-extrabold text-white mb-4">Ready to sequence?</h2>
                <p className="text-lg text-secondary mb-8">
                  Begin the qualification process. Due to bandwidth, we only accept candidates positioned for true scale.
                </p>
                <Button variant="primary" onClick={() => window.location.href = '/#book'}>
                  Apply For Placement
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProgramPage;
