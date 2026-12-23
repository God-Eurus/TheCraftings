import { useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import LightSwitch from '../components/LightSwitch';

interface HomeProps {
  onNavigate: (page: string) => void;
}

// --- Color Palette ---
// Main Background: #1c1812 (Very Dark Brown/Black)
// Contrast Background: #14110d (Darker Black - for "Selected Works" & Hovers)
// Text/Accent: #CBD2A4 (Sage Beige)
// Highlight Accent: #829056 (Muted Olive - for "Craftsmenship" & Buttons)

// --- Animation Variants ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Media is uncovered from the bottom up, like a blind being raised
const unveil: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } }
};

// Headline lines rise out of a mask
const rise: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};

const AtelierPage = ({ onNavigate }: HomeProps) => {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : 160]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-[#1c1812] min-h-screen font-sans text-[#CBD2A4] overflow-x-hidden selection:bg-[#829056] selection:text-white">
      

      {/* --- SECTION 1: HERO --- */}
      <section className="relative min-h-screen w-full overflow-hidden flex flex-col">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <motion.img
            style={{ y: drift }} 
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover object-center"
          />
          
          {/* Static Gradient Overlay matching #1c1812 */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1812] via-black/60 to-transparent opacity-90" />
          {/* Keeps nav links readable over bright parts of the photo */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent opacity-80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-end flex-1 w-full px-6 lg:px-16 pt-28 pb-10 md:pb-16 max-w-7xl mx-auto">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl space-y-6"
          >
            
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-3 pl-1">
              <div className="w-12 h-[1px] bg-[#CBD2A4]/60"></div>
              <span className="text-[#CBD2A4] font-body text-xs uppercase tracking-[0.2em] drop-shadow-md">Interior Design Studio</span>
            </motion.div>

            <motion.h1 variants={staggerContainer} className="font-heading text-5xl lg:text-7xl leading-[1.05] font-medium text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span variants={rise} className="block">Your Vision</motion.span>
              </span>
              <span className="block overflow-hidden pb-3">
                <motion.span variants={rise} className="block">
                  Our <span className="font-bold text-[#a3b36d]">Craftsmanship</span>
                </motion.span>
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="font-body text-[#CBD2A4] text-sm md:text-base font-medium leading-relaxed max-w-xl pl-1 border-l-2 border-[#CBD2A4]/50 pl-6 ml-1 drop-shadow-lg text-shadow-sm">
              Where functionality meets elegance. We create bespoke living spaces that inspire, endure, and reflect your unique narrative.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-5 pt-4 pl-1">
              {/* Button BG: #829056 */}
              <button 
                onClick={() => onNavigate('Contact')}
                className="group relative bg-[#829056] text-white px-8 py-3 rounded-full font-body text-xs md:text-sm font-semibold tracking-wide overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Your Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              
              <button onClick={() => onNavigate('Portfolio')} className="group flex items-center justify-center gap-2 px-8 py-3 rounded-full font-body text-xs md:text-sm font-medium tracking-wide text-white border border-[#CBD2A4]/50 hover:bg-[#CBD2A4]/10 hover:border-[#CBD2A4] transition-all hover:backdrop-blur-md drop-shadow-md bg-black/20">
                View Portfolio
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Bar - Matches #1c1812 */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="relative border-t border-[#CBD2A4]/10 bg-[#1c1812]/95 backdrop-blur-sm z-20"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-6 pb-24 lg:py-8">
            <div className="grid grid-cols-3 gap-4 md:gap-12">
              <StatItem number="25+" label="Projects Completed" />
              <StatItem number="6+" label="Years Experience" />
              <StatItem number="98%" label="Client Satisfaction" />
            </div>
          </div>
        </motion.div>
      </section>

      <LightSwitch />
      <ServicesSection />
      <SelectedWorks onNavigate={onNavigate} />
      <ProcessSection />
    </div>
    </MotionConfig>
  );
};

/* --- SUB-COMPONENTS --- */

const StatItem = ({ number, label }: { number: string; label: string }) => (
  <div className="group cursor-default">
    <h3 className="font-heading lining-nums text-3xl md:text-5xl text-white mb-1 transition-colors duration-300">
      <span className="group-hover:text-[#829056] transition-colors">{number}</span>
    </h3>
    <p className="font-body text-[10px] md:text-xs uppercase tracking-wide md:tracking-widest text-[#CBD2A4]/60 group-hover:text-[#CBD2A4] transition-colors">
      {label}
    </p>
  </div>
);

const services = [
  {
    title: "Interior Design / Styling",
    desc: "Refined, harmonious interiors that bring your personal style to life with thoughtful detailing.",
    details: "We blend planning, functional layouts and curated materials into interiors that feel timeless and lived in. Styling adds the final layer of warmth through décor, textures, colors and accents, so every home feels uniquely yours.",
    image: "/images/IMG_3730.jpg"
  },
  {
    title: "Modular Kitchen",
    desc: "Smart, space-saving kitchens that fit together perfectly and stay easy to maintain.",
    details: "A modular kitchen is a planned system of customizable units, designed for smart storage, easy access and seamless daily use, and crafted around your cooking style and routine.",
    image: "/images/kitchen.jpg"
  },
  {
    title: "Renovation Management",
    desc: "Full oversight of your renovation, from flawless execution to timely delivery.",
    details: "We serve as your on-site partner, coordinating contractors, engineers and suppliers. Timelines, budgets and design integrity are rigorously maintained, so every detail aligns with your vision.",
    image: "/images/IMG_3794.jpg"
  }
];

// Click opens a service; hovering another one only previews its photo, so rows never move under the cursor
const ServicesSection = () => {
  const [open, setOpen] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? open ?? 0;

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-16 max-w-7xl mx-auto">
      <h2 className="font-heading text-4xl md:text-5xl text-white">Design Disciplines</h2>

      <div className="grid lg:grid-cols-[1fr_24rem] gap-16 xl:gap-24 mt-12 items-start">
        <div onMouseLeave={() => setHovered(null)}>
          {services.map((service, idx) => (
            <div key={service.title} onMouseEnter={() => setHovered(idx)} className="border-t border-[#CBD2A4]/15 last:border-b">
              <h3>
                <button
                  onClick={() => setOpen(open === idx ? null : idx)}
                  aria-expanded={open === idx}
                  aria-controls={`service-${idx}`}
                  className="group w-full flex items-center justify-between gap-6 py-7 text-left"
                >
                  <span className={`font-heading text-3xl lg:text-5xl transition-all duration-500 ${
                    shown === idx ? 'text-white lg:translate-x-3' : 'text-[#CBD2A4]/60'
                  }`}>
                    {service.title}
                  </span>
                  <Plus className={`shrink-0 text-[#CBD2A4] transition-transform duration-500 ${open === idx ? 'rotate-[135deg]' : 'group-hover:rotate-90'}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === idx && (
                  <motion.div
                    id={`service-${idx}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-9 lg:pl-3 max-w-xl font-body leading-relaxed">
                      <p className="text-white">{service.desc}</p>
                      <p className="text-sm text-[#CBD2A4]/80 mt-4">{service.details}</p>
                      <img src={service.image} alt="" loading="lazy" className="lg:hidden w-full aspect-[4/3] object-cover mt-6" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="hidden lg:block relative aspect-[4/5] overflow-hidden" aria-hidden>
          {services.map((service, idx) => (
            <img
              key={service.image}
              src={service.image}
              alt=""
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                shown === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const SelectedWorks = ({ onNavigate }: HomeProps) => {
  return (
    // Contrast BG: #14110d
    <section className="py-24 bg-[#14110d] relative z-10">
      <div className="px-6 lg:px-16 max-w-7xl mx-auto">
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           variants={fadeInUp}
           className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl text-white">Selected Works</h2>
          <button onClick={() => onNavigate('Portfolio')} className="flex items-center gap-2 text-sm font-body uppercase tracking-widest text-[#CBD2A4]/70 hover:text-white transition-colors mt-4 md:mt-0">
            <span className="hover:text-[#829056] flex items-center gap-2 transition-colors">
              View All Projects <ArrowRight size={16} />
            </span>
          </button>
        </motion.div>

        {/* Project 1 */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-12 mb-24 items-center group"
        >
          {/* CHANGED: Added max-w-md and mx-auto to constrain width and center */}
          <motion.a href="#Portfolio/2" aria-label="The 17:17 Store" variants={unveil} className="block overflow-hidden relative max-w-md mx-auto w-full">
            {/* LOCAL VIDEO 1 */}
            <video
              autoPlay
              loop
              muted
              playsInline
              // CHANGED: aspect-[4/3] to aspect-[2/3] for a taller height
              className="w-full aspect-[2/3] object-cover transition-transform duration-700 group-hover:scale-105"
            >
              {/* Ensure "project-1.mp4" exists in your public/videos folder */}
              <source src="/videos/video1.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
          </motion.a>

          <motion.div variants={fadeInUp} className="md:pl-8">
            <span className="text-xs font-body tracking-widest uppercase text-[#829056]">Commercial</span>
            <h3 className="font-heading text-white text-4xl mt-3 mb-6">The 17:17 Store</h3>
            <p className="font-body text-[#CBD2A4]/70 leading-relaxed mb-8 max-w-md">
              From blank canvas to vintage chic. This transformation started from the ground up with essential civil work and deep dives into multiple moodboards. We took a unique approach by using the boutique’s own fabrics for the interior styling, weaving the brand's identity directly into the room. <br/>By upgrading the floors and walls and installing grand, sweeping curtains, we successfully tricked the eye making the space feel significantly larger and more majestic. The result is a grand, vintage inspired home for fashion.
            </p>
            <button onClick={() => onNavigate('Portfolio/2')} className="flex items-center gap-2 text-sm border-b border-[#CBD2A4]/20 text-[#CBD2A4] pb-1 transition-all hover:border-[#829056]">
              <span className="hover:text-[#829056] flex items-center gap-2 transition-colors">
                Explore Project <ArrowUpRight size={16} />
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Project 2 */}
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: "-100px" }}
           variants={staggerContainer}
           className="grid md:grid-cols-2 gap-12 items-center group"
        >
          <motion.div variants={fadeInUp} className="order-2 md:order-1 md:pr-8 md:text-right flex flex-col items-start md:items-end">
            <span className="text-xs font-body tracking-widest uppercase text-[#829056]">Residential</span>
            <h3 className="font-heading text-white text-4xl mt-3 mb-6">The Mathur's Apartment</h3>
            <p className="font-body text-[#CBD2A4]/70 leading-relaxed mb-8 max-w-md">
  Welcome to The Mathur's Apartment, a 3BHK where we ditched the "standard" look for 100% custom design.
  <br />

  <strong className="text-[#CBD2A4]">The Vibe:</strong> Earthy and textured, featuring different limestone finishes on the walls and one of a kind furniture.
  <br />

  <strong className="text-[#CBD2A4]">The Passage:</strong> The lobby sets a nostalgic tone with tinted mirrors and beautiful hanging lights, personalized with the family's own photographs for a warm, vintage touch.
  <br />
  <strong className="text-[#CBD2A4]">The Request:</strong> A special demand for the daughter’s room—we delivered a vibrant, pink themed haven designed just for her.
  <br />
  <strong className="text-[#CBD2A4]">The Escape:</strong> The balcony features a custom open bar blending rustic stone walls with eco friendly bamboo and cane furniture.
</p>
            <button onClick={() => onNavigate('Portfolio/1')} className="flex items-center gap-2 text-sm border-b border-[#CBD2A4]/20 text-[#CBD2A4] pb-1 transition-all hover:border-[#829056]">
              <span className="hover:text-[#829056] flex items-center gap-2 transition-colors">
                 Explore Project <ArrowUpRight size={16} />
              </span>
            </button>
          </motion.div>
          
          {/* CHANGED: Added max-w-md and mx-auto to constrain width and center */}
          <motion.a href="#Portfolio/1" aria-label="The Mathur's Apartment" variants={unveil} className="order-1 md:order-2 block overflow-hidden relative max-w-md mx-auto w-full">
             {/* LOCAL VIDEO 2 */}
             <video
              autoPlay
              loop
              muted
              playsInline
              // CHANGED: aspect-[4/3] to aspect-[2/3] for a taller height
              className="w-full aspect-[2/3] object-cover transition-transform duration-700 group-hover:scale-105"
            >
              {/* Ensure "project-2.mp4" exists in your public/videos folder */}
              <source src="/videos/video2.mp4" type="video/mp4" />
            </video>
             <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

const steps = [
  { title: "Discovery", txt: "Understanding your lifestyle and aesthetic aspirations." },
  { title: "Concept", txt: "Moodboards and spatial planning to define the direction." },
  { title: "Detailed Design", txt: "Material selection, technical drawings, and procurement." },
  { title: "Execution", txt: "Construction oversight and final styling placement." }
];

// Each step lights up as the line reaches it
const Step = ({ step, i, progress }: { step: typeof steps[number]; i: number; progress: MotionValue<number> }) => {
  const at = i / steps.length;
  const opacity = useTransform(progress, [at, at + 0.12], [0.35, 1]);
  const dot = useTransform(progress, [at, at + 0.08], [0, 1]);

  return (
    <motion.li style={{ opacity }} className="relative pl-10 md:pl-0 md:pt-12">
      <span className="absolute left-0 top-1.5 md:top-0 w-[15px] h-[15px] rounded-full border border-[#CBD2A4] bg-[#1c1812] grid place-items-center">
        <motion.span style={{ scale: dot }} className="w-[7px] h-[7px] rounded-full bg-[#CBD2A4]" />
      </span>
      <h3 className="font-heading text-3xl text-white">{i + 1}. {step.title}</h3>
      <p className="font-body text-sm leading-relaxed text-[#CBD2A4]/80 mt-3 max-w-[16rem]">{step.txt}</p>
    </motion.li>
  );
};

const ProcessSection = () => {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.85', 'end 0.55'] });

  return (
    <section className="py-24 lg:py-32 max-w-7xl mx-auto px-6 lg:px-16">
      <h2 className="font-heading lining-nums text-white text-4xl md:text-5xl mb-14 md:mb-20">The Methodology</h2>
      <div ref={list} className="relative">
        <div className="absolute left-[7px] top-2 bottom-0 w-px md:left-0 md:right-0 md:top-[7px] md:bottom-auto md:w-auto md:h-px bg-[#CBD2A4]/20">
          <motion.div style={{ scaleX: scrollYProgress }} className="hidden md:block h-full bg-[#CBD2A4] origin-left" />
          <motion.div style={{ scaleY: scrollYProgress }} className="md:hidden h-full bg-[#CBD2A4] origin-top" />
        </div>
        <ol className="grid md:grid-cols-4 gap-12 md:gap-8 lining-nums">
          {steps.map((step, i) => (
            <Step key={step.title} step={step} i={i} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default AtelierPage;