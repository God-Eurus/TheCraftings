import { useEffect, useRef, useState } from 'react';
import { animate, motion, AnimatePresence, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import Hero from '../components/Hero';
import LightSwitch from '../components/LightSwitch';
import { Drift, Scene } from '../components/Scroll';
import { reveal, rise, sequence, unveil } from '../reveal';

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

const AtelierPage = ({ onNavigate, arrived }: HomeProps & { arrived: boolean }) => {
  return (
    <div className="bg-[#1c1812] min-h-screen font-sans text-[#CBD2A4] overflow-x-clip selection:bg-[#829056] selection:text-white">
      

      <Scene leave><Hero onNavigate={onNavigate} arrived={arrived} /></Scene>
      <Scene enter leave><LightSwitch /></Scene>
      <ScrollStrip />
      <ServicesSection />
      <SelectedWorks onNavigate={onNavigate} />
      <ProcessSection />
    </div>
  );
};

/* --- SUB-COMPONENTS --- */

const strip = ['Interior Architecture', 'Modular Kitchens', 'Lighting Design', 'Bespoke Furniture', 'Space Planning', 'Styling & Art Curation'];

// A line of services that slides sideways as the page scrolls, and rests when it does
const ScrollStrip = () => {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], calm ? ['0%', '0%'] : ['0%', '-35%']);

  return (
    <div ref={ref} className="relative bg-[#1c1812] overflow-hidden border-b border-[#CBD2A4]/15 py-6 lg:py-8" aria-hidden>
      <motion.div style={{ x }} className="flex w-max font-heading italic text-heading text-[#CBD2A4]/70 whitespace-nowrap">
        {[...strip, ...strip].map((word, i) => (
          <span key={i} className="flex items-center">
            {word}
            <span className="mx-6 lg:mx-10 w-1.5 h-1.5 rounded-full bg-[#829056]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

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

// Click opens or closes a service; hovering one only previews its photo, so rows never move under the cursor
const ServicesSection = () => {
  const [open, setOpen] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? open ?? 0;

  return (
    <section className="py-16 md:py-24 lg:py-32 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-[1fr_24rem] gap-16 xl:gap-24">
        <div className="flex flex-col justify-between gap-10">
          <motion.h2 {...reveal} className="font-heading text-title text-white">Design Disciplines</motion.h2>
          {/* On desktop the rows share any spare height, so the list ends level with the photo even when all are closed */}
          <motion.div {...sequence} onMouseLeave={() => setHovered(null)} className="lg:grow lg:flex lg:flex-col">
            {services.map((service, idx) => (
              <motion.div key={service.title} variants={rise} onMouseEnter={() => setHovered(idx)} className="border-t border-[#CBD2A4]/15 last:border-b lg:grow lg:flex lg:flex-col lg:justify-center">
                <h3>
                  <button
                    onClick={() => setOpen(open === idx ? null : idx)}
                    aria-expanded={open === idx}
                    aria-controls={`service-${idx}`}
                    className="group w-full flex items-center justify-between gap-6 py-7 text-left"
                  >
                    <span className={`font-heading text-heading transition-colors duration-500 ${
                      shown === idx ? 'text-white' : 'text-[#CBD2A4]/60'
                    }`}>
                      {service.title}
                    </span>
                    {open === idx
                      ? <Minus className="shrink-0 text-[#CBD2A4]" />
                      : <Plus className="shrink-0 text-[#CBD2A4] transition-transform duration-500 group-hover:rotate-90" />}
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
                      <div className="pb-8 font-body text-copy md:grid md:grid-cols-2 md:gap-10 lg:block lg:max-w-xl">
                        <div>
                        <p className="text-white">{service.desc}</p>
                        <p className="text-[#CBD2A4]/80 mt-3">{service.details}</p>
                        </div>
                        <img src={service.image} alt="" loading="lazy" className="lg:hidden w-full aspect-[4/3] object-cover mt-6 md:mt-0" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div {...sequence} className="hidden lg:block relative min-h-[30rem]" aria-hidden>
          <motion.div variants={unveil} className="glow absolute inset-0 overflow-hidden">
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const stats = [
  { number: 25, unit: '+', label: 'Projects Completed' },
  { number: 6, unit: '+', label: 'Years Experience' },
  { number: 98, unit: '%', label: 'Client Satisfaction' },
];

// Counts up from zero the first time it is seen
const CountUp = ({ to, unit }: { to: number; unit: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const calm = useReducedMotion();
  const value = useMotionValue(calm ? to : 0);
  const text = useTransform(value, (v) => `${Math.round(v)}${unit}`);

  useEffect(() => {
    if (!seen || calm) return;
    const count = animate(value, to, { duration: 1.6, ease: 'easeOut' });
    return () => count.stop();
  }, [seen, calm, to, value]);

  return <motion.span ref={ref}>{text}</motion.span>;
};

const SelectedWorks = ({ onNavigate }: HomeProps) => {
  return (
    // Contrast BG: #14110d
    <section className="py-16 md:py-24 bg-[#14110d] relative z-10">
      <div className="px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           variants={fadeInUp}
           className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16"
        >
          <h2 className="font-heading text-title text-white">Selected Works</h2>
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
          className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24 items-center group"
        >
          {/* CHANGED: Added max-w-md and mx-auto to constrain width and center */}
          <motion.a href="#Portfolio/2" aria-label="The 17:17 Store" variants={unveil} className="glow block overflow-hidden max-w-md mx-auto w-full">
            {/* LOCAL VIDEO 1 */}
            <Drift>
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
            </Drift>
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
          </motion.a>

          <motion.div variants={fadeInUp} className="lg:pl-8">
            <span className="text-xs font-body tracking-widest uppercase text-[#829056]">Commercial</span>
            <h3 className="font-heading text-white text-heading mt-3 mb-4 md:mb-6">The 17:17 Store</h3>
            <p className="font-body text-copy text-[#CBD2A4]/70 mb-6 md:mb-8 max-w-md line-clamp-5 md:line-clamp-none">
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
           className="grid md:grid-cols-2 gap-8 md:gap-12 items-center group"
        >
          <motion.div variants={fadeInUp} className="order-2 md:order-1 lg:pr-8 lg:text-right flex flex-col items-start lg:items-end">
            <span className="text-xs font-body tracking-widest uppercase text-[#829056]">Residential</span>
            <h3 className="font-heading text-white text-heading mt-3 mb-4 md:mb-6">The Mathur's Apartment</h3>
            <p className="font-body text-copy text-[#CBD2A4]/70 mb-6 md:mb-8 max-w-md line-clamp-5 md:line-clamp-none">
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
          <motion.a href="#Portfolio/1" aria-label="The Mathur's Apartment" variants={unveil} className="glow order-1 md:order-2 block overflow-hidden max-w-md mx-auto w-full">
             {/* LOCAL VIDEO 2 */}
             <Drift>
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
             </Drift>
             <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
          </motion.a>
        </motion.div>

        <motion.dl
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="grid grid-cols-3 gap-4 md:gap-12 mt-14 md:mt-24 pt-10 border-t border-[#CBD2A4]/15 text-center"
        >
          {stats.map(({ number, unit, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="font-body text-xs md:text-sm text-[#CBD2A4]/70">{label}</dt>
              <dd className="font-heading lining-nums text-title text-white"><CountUp to={number} unit={unit} /></dd>
            </div>
          ))}
        </motion.dl>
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
      <h3 className="font-heading text-card text-white">{i + 1}. {step.title}</h3>
      <p className="font-body text-sm leading-relaxed text-[#CBD2A4]/80 mt-3 max-w-[16rem]">{step.txt}</p>
    </motion.li>
  );
};

const ProcessSection = () => {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.85', 'end 0.55'] });

  return (
    <section className="py-16 md:py-24 lg:py-32 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
      <motion.h2 {...reveal} className="font-heading lining-nums text-white text-title mb-10 md:mb-20">The Methodology</motion.h2>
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