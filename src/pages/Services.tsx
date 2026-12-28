import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import Breadcrumbs from '../components/Breadcrumbs';
import { draw, reveal, rise, sequence, settle } from '../reveal';

// Stock photos (Unsplash)
const services = [
  {
    title: 'Interior Architecture',
    text: 'Comprehensive interior design from concept boards to final installation, curated to reflect your unique narrative.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=75&auto=format&fit=crop',
    alt: 'Warm living room with a grey sofa and leather stools',
    crop: 'object-center',
  },
  {
    title: 'Modular Kitchens',
    text: 'Custom-fitted kitchen layouts that balance functional intelligence with aesthetic warmth, creating the perfect heart for your home.',
    image: 'https://images.unsplash.com/photo-1674316425776-26dbf1a368eb?w=1400&q=75&auto=format&fit=crop',
    alt: 'Dark modular kitchen with lit counters and an island',
    crop: 'object-center',
  },
  {
    title: 'Lighting Design',
    text: 'Atmospheric lighting plans that define the mood, combining architectural fixtures with decorative statement pieces.',
    image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1400&q=75&auto=format&fit=crop',
    alt: 'Pendant light above a wooden table',
    crop: 'object-top',
  },
  {
    title: 'Bespoke Furniture',
    text: 'Custom cabinetry, millwork, and furniture design tailored specifically to the dimensions and style of your space.',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=1400&q=75&auto=format&fit=crop',
    alt: 'Wooden sideboard under a round mirror',
    crop: 'object-[50%_40%]',
  },
  {
    title: 'Space Planning',
    text: 'Strategic layout design that optimizes flow and functionality, ensuring every square foot serves a purpose.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=75&auto=format&fit=crop',
    alt: 'Open-plan dining area beside a staircase',
    crop: 'object-center',
  },
  {
    title: 'Styling & Art Curation',
    text: 'The finishing touches. We source unique art, artifacts, and textiles to bring warmth and character to the home.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1400&q=75&auto=format&fit=crop',
    alt: 'Wall of framed art and small plants',
    crop: 'object-center',
  },
];

const stages = ['Concept Development', 'Technical Detailing', 'Material Selection', 'Project Management'];

// Card colours repeat in this order, so a card never slides over one of its own colour
const tones = [
  { card: 'bg-[#ece3cf] text-[#1c1812]/80', title: 'text-[#1c1812]', line: 'bg-[#1c1812]' },
  { card: 'bg-[#CBD2A4] text-[#1c1812]/80', title: 'text-[#1c1812]', line: 'bg-[#1c1812]' },
  { card: 'bg-[#3a3226] text-[#e6e9d3]', title: 'text-white', line: 'bg-[#CBD2A4]' },
];

// Shrinks back a little while the next card slides over it
const ServiceCard = ({ service, i, progress }: { service: typeof services[number]; i: number; progress: MotionValue<number> }) => {
  const tone = tones[i % tones.length];
  const last = services.length - 1;
  const calm = useReducedMotion();
  const scale = useTransform(progress, [i / last, (i + 1) / last], [1, calm || i === last ? 1 : 0.94]);

  return (
    <motion.article
      {...sequence}
      style={{ top: `${84 + i * 10}px`, scale, transformOrigin: 'top' }}
      className={`[@media(min-height:640px)]:sticky overflow-hidden grid grid-rows-[1fr_auto] md:grid-rows-1 md:grid-cols-2 h-[31rem] md:h-[26rem] lg:h-[calc(100vh-13rem)] lg:min-h-[26rem] lg:max-h-[40rem] shadow-[0_-12px_32px_rgba(0,0,0,0.35)] ${tone.card}`}
    >
      <div className={`glow overflow-hidden min-h-0 ${i % 2 ? 'md:order-last' : ''}`}>
        <motion.img variants={settle} src={service.image} alt={service.alt} className={`w-full h-full object-cover ${service.crop}`} />
      </div>
      <div className="p-6 md:p-10 lg:p-16 flex flex-col justify-center">
        <motion.h2 variants={rise} className={`font-heading text-title ${tone.title}`}>{service.title}</motion.h2>
        <motion.span variants={draw} className={`block w-16 h-px my-4 lg:my-6 origin-left ${tone.line}`} aria-hidden />
        <motion.p variants={rise} className="max-w-md">{service.text}</motion.p>
      </div>
    </motion.article>
  );
};

export default function Services() {
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start 84px', 'end end'] });

  return (
    <div className="w-full min-h-screen bg-[#1c1812] text-[#CBD2A4] font-body text-copy selection:bg-[#829056] selection:text-white">
      <Breadcrumbs current="Services" />

      <div className="max-w-[88rem] mx-auto px-6 md:px-12 lg:px-16 pt-3">
        <motion.header {...sequence} className="md:flex md:items-end md:justify-between md:gap-12">
          <motion.h1 variants={rise} className="md:shrink-0 font-heading text-display text-white">Design That Resonates</motion.h1>
          <motion.p variants={rise} className="max-w-md mt-3 md:mt-0">
            We offer more than design. We craft experiences through clarity, texture, intention, and thoughtful presence.
          </motion.p>
        </motion.header>

        {/* Each card sticks a little lower than the last, so the next one slides over it like a stack of samples.
            Very short screens skip the sticking, because a card would not fit */}
        <div ref={stack} className="mt-8 grid gap-6">
          {services.map((service, i) => <ServiceCard key={service.title} service={service} i={i} progress={scrollYProgress} />)}
        </div>

        <section className="py-16 md:py-20 lg:py-28 grid gap-10 md:grid-cols-2 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <motion.div {...reveal}>
            <h2 className="font-heading text-title text-white">Holistic Approach</h2>
            <p className="mt-4 max-w-md text-[#CBD2A4]/80">
              We believe that every detail matters. From the way light enters a room to the texture of the flooring
              underfoot, our comprehensive service ensures a cohesive and tranquil environment tailored to your lifestyle.
            </p>
            <a
              href="#Contact"
              className="group inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-[#CBD2A4] text-[#1c1812] hover:bg-white text-sm font-semibold transition-colors active:scale-95"
            >
              Start Your Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
          {/* Steps down to the right on wide screens */}
          <motion.ol {...sequence} className="grid gap-5 self-center">
            {stages.map((stage, i) => (
              <motion.li key={stage} variants={rise} style={{ '--step': i } as React.CSSProperties} className="flex items-baseline gap-5 lg:ml-[calc(var(--step)*4rem)]">
                <span className="font-heading lining-nums text-title text-[#a3b36d]">{i + 1}</span>
                <span className="font-heading text-heading text-white">{stage}</span>
              </motion.li>
            ))}
          </motion.ol>
        </section>
      </div>
    </div>
  );
}
