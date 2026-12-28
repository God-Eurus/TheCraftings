import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Breadcrumbs from '../components/Breadcrumbs';
import { Scene } from '../components/Scroll';
import { draw, reveal, rise, sequence, settle } from '../reveal';

const facts = [
  ['Principal Designers', 'Nitya Kabra\nArchana Kabra'],
  ['Founded', '2023'],
  ['Studio', 'Jaipur, Rajasthan'],
];

const principles = [
  {
    title: 'Timeless Elegance',
    text: 'We design spaces that transcend fleeting trends, creating interiors that remain beautiful and relevant for decades.',
    image: '/images/dining-lights-on.jpg',
    alt: "Dining area in The Mathur's Apartment",
  },
  {
    title: 'Functional Beauty',
    text: 'Form and function are inseparable. Every design decision enhances both aesthetics and livability.',
    image: '/images/IMG_3794.jpg',
    alt: 'Reception counter at Scientific Agencies',
  },
  {
    title: 'Personalized Approach',
    text: 'Your vision guides our process. We listen, collaborate, and create spaces that are uniquely yours.',
    image: '/images/IMG_3730.jpg',
    alt: "Balcony with a neon sign in The Mathur's Apartment",
  },
];

// Cards start left to right; inside each, the photo comes before the text
const cardSteps = (i: number) => ({
  hidden: {},
  visible: { transition: { delayChildren: i * 0.15, staggerChildren: 0.15 } },
});

export default function About() {
  const quote = useRef<HTMLElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: quote, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], calm ? ['0%', '0%'] : ['-10%', '10%']);

  return (
    <div className="w-full min-h-screen bg-[#1c1812] text-[#CBD2A4] selection:bg-[#829056] selection:text-white">
      <Breadcrumbs current="About" />
      <div className="max-w-[88rem] mx-auto px-6 md:px-12 lg:px-16 pt-3 pb-24 font-body text-copy">
        {/* Opening: same frame as the project pages, with the founders in place of the project */}
        <motion.div {...sequence} className="grid gap-6 md:gap-x-10 lg:gap-x-16 md:grid-cols-[5fr_7fr] md:grid-rows-[auto_1fr]">
          <header>
            <motion.h1 variants={rise} className="font-heading text-display text-white">The Craftings Story</motion.h1>
            <motion.p variants={rise} className="max-w-md mt-3 lg:mt-5">Creating spaces that inspire, endure, and transcend the ordinary.</motion.p>
          </header>
          <motion.div
            variants={rise}
            className="glow w-full overflow-hidden aspect-[4/5] lg:aspect-[21/20] lg:max-h-[calc(100vh-11rem)] bg-white/5 md:col-start-2 md:row-start-1 md:row-span-2"
          >
            <motion.img
              variants={settle}
              src="/images/founders.jpeg"
              alt="Nitya Kabra and Archana Kabra, the mother and daughter behind The Craftings"
              className="w-full h-full object-cover object-[50%_45%]"
            />
          </motion.div>
          <motion.dl {...sequence} className="md:self-end text-sm border-b border-[#CBD2A4]/15">
            {facts.map(([label, value]) => (
              <motion.div key={label} variants={rise} className="relative flex justify-between gap-6 py-3 xl:py-5">
                <dt className="text-[#CBD2A4]/70">
                  <motion.span variants={draw} className="absolute top-0 inset-x-0 h-px bg-[#CBD2A4]/15 origin-left" aria-hidden />
                  {label}
                </dt>
                <dd className="text-white text-right lining-nums whitespace-pre-line">{value}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.section {...sequence} className="mt-16 md:mt-20 lg:mt-28 grid gap-6 lg:gap-x-16 lg:grid-cols-[5fr_7fr]">
          <motion.h2 variants={rise} className="font-heading text-title text-white text-balance">Design has always been the language of their home.</motion.h2>
          <div className="grid gap-5 md:grid-cols-2 md:gap-10 text-[#CBD2A4]/80">
            <motion.p variants={rise}>
              While the mother spent years mastering the art of interiors through pure passion and experience, the daughter
              turned that legacy into a profession with a formal education. In 2023, they joined forces to launch The
              Craftings, merging decades of instinctive style with technical expertise.
            </motion.p>
            <motion.p variants={rise}>
              What began as an intimate studio has evolved into an award-winning design firm serving a global clientele who
              value discretion and detail. It is a brand rooted in trust, creativity, and a deep understanding of how a
              space should feel.
            </motion.p>
          </div>
        </motion.section>

        <section className="mt-16 md:mt-20 lg:mt-28">
          <motion.div {...reveal} className="md:flex md:items-end md:justify-between md:gap-12">
            <h2 className="font-heading text-title text-white">What We Believe</h2>
            <p className="max-w-sm mt-3 md:mt-0 text-[#CBD2A4]/80">
              We approach each project with fresh eyes, ensuring that no two spaces are ever the same.
            </p>
          </motion.div>
          <div className="mt-8 lg:mt-10 grid md:grid-cols-3 gap-6 lg:gap-4">
            {principles.map((item, i) => (
              <motion.div key={item.title} {...sequence} variants={cardSteps(i)} className="group flex items-center gap-5 md:block">
                <motion.div variants={rise} className="glow w-2/5 md:w-full shrink-0 aspect-[3/4] lg:aspect-[4/5] overflow-hidden bg-white/5">
                  <motion.div variants={settle} className="w-full h-full">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                  </motion.div>
                </motion.div>
                <motion.div variants={rise} className="md:mt-5 md:pr-4">
                  <h3 className="font-heading text-card text-white group-hover:text-[#a3b36d] transition-colors duration-300">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#CBD2A4]/80 mt-2">{item.text}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>

        <Scene enter>
        <section ref={quote} className="relative isolate overflow-hidden mt-16 md:mt-20 lg:mt-28 px-6 py-20 lg:py-28">
          {/* Taller than the section, so it can drift behind the quote as the page scrolls */}
          <motion.img style={{ y: drift }} src="/images/IMG_3733.jpg" alt="" loading="lazy" className="absolute inset-x-0 -top-[15%] -z-10 w-full h-[130%] object-cover object-[50%_60%]" />
          <div className="absolute inset-0 -z-10 bg-[#14110d]/75" />
          <motion.blockquote {...reveal} className="max-w-4xl mx-auto text-center font-heading italic text-heading text-white text-balance">
            “Design is not merely about decoration; it is the thoughtful curation of a lifestyle, creating spaces that
            resonate with clarity, comfort, and timeless elegance.”
          </motion.blockquote>
        </section>
        </Scene>

        <motion.section {...reveal} className="mt-14 lg:mt-20 md:flex md:items-center md:justify-between md:gap-12">
          <div>
            <h2 className="font-heading text-title text-white">Let's create something beautiful</h2>
            <p className="max-w-lg mt-3 text-[#CBD2A4]/80">
              Ready to start your design journey? We'd love to hear about your project and explore how we can bring your
              vision to life.
            </p>
          </div>
          <a
            href="#Contact"
            className="group shrink-0 inline-flex items-center gap-2 mt-6 md:mt-0 px-6 py-3 rounded-full bg-[#CBD2A4] text-[#1c1812] hover:bg-white text-sm font-semibold transition-colors active:scale-95"
          >
            Get In Touch <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.section>
      </div>
    </div>
  );
}
