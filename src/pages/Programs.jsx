import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, PenTool, Globe, Rocket, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const programsData = [
  {
    id: 'brand',
    icon: <Globe size={48} strokeWidth={1} className="text-accent-blue" />,
    title: 'Authority Architecture',
    desc: 'Craft an undeniable personal brand identity. Position yourself precisely to command your niche and monetize attention seamlessly without aggressive outreach.',
    link: '/programs/brand',
    gridClass: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 'job',
    icon: <Briefcase size={36} strokeWidth={1} className="text-gold" />,
    title: 'Executive Placement',
    desc: 'Bypass standard applications. Cultivate a profile that attracts tier-one employers.',
    link: '/programs/job',
    gridClass: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'freelance',
    icon: <PenTool size={36} strokeWidth={1} className="text-gold" />,
    title: 'Sovereign Consultant',
    desc: 'Build independent consulting revenue via exclusive international clients.',
    link: '/programs/freelance',
    gridClass: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'founder',
    icon: <Rocket size={48} strokeWidth={1} className="text-accent-blue" />,
    title: 'Founder Branding',
    desc: 'Establish a massive personal moat around your commercial enterprise natively. Drive high-intent organic traction through elite founder-led positioning strategies.',
    link: '/programs/founder',
    gridClass: 'md:col-span-3'
  }
];

const ProgramCard = ({ prog, navigate }) => {
  return (
    <motion.div
      onClick={() => navigate(prog.link)}
      className={`glass-panel relative group flex flex-col justify-between overflow-hidden cursor-pointer ${prog.gridClass} p-8 lg:p-12`}
      style={{
        backgroundColor: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '16px',
        transition: 'all 0.4s ease'
      }}
      whileHover={{ scale: 0.98 }}
    >
      {/* Hover glow artifact */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[16px] pointer-events-none" />
      
      <div className="relative z-10 flex flex-col h-full gap-8 md:gap-12 items-start text-left">
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
          {prog.icon}
        </div>
        
        <div className="mt-auto max-w-2xl w-full">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4 group-hover:text-gold transition-colors duration-400">
            {prog.title}
          </h2>
          <p className="text-lg text-secondary leading-relaxed mb-8">
            {prog.desc}
          </p>
          
          <div className="flex items-center gap-3 text-sm font-bold tracking-widest uppercase text-accent-blue opacity-80 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
            Explore Protocol <ArrowRight size={18} strokeWidth={2} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Programs = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div className="section-minimal pt-40 min-h-screen pb-32">
        <div className="container max-w-7xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-24 text-center max-w-4xl mx-auto"
          >
            <p className="text-secondary tracking-widest uppercase text-xs mb-4">Program Catalog</p>
            <h1 className="text-[4rem] lg:text-[6rem] font-extrabold mb-6 tracking-tighter leading-none text-white">
              Choose Your <span className="text-gold">Path.</span>
            </h1>
            <p className="text-xl text-secondary font-medium leading-relaxed">
              Highly specialized architectures designed to transition you away from the noise and into the top 1% of market authority.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.15 }}
          >
            {programsData.map((prog) => (
              <ProgramCard key={prog.id} prog={prog} navigate={navigate} />
            ))}
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
};

export default Programs;

// Duplicate removed.
