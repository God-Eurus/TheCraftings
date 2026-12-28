import { useEffect, useRef, type PointerEvent } from 'react';
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls, type Variants } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { fit, photo } from '../heroPhoto';
import Sketch from './Sketch';

// Where the slider rests: this much sketch in %, the rest finished room
const REST = 30;

// Lines rise out of a mask
const rise: Variants = {
  hidden: { y: '110%' },
  visible: (i: number) => ({ y: '0%', transition: { duration: 1, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] } }),
};

// `arrived` turns true once the opening scene has let the visitor in
export default function Hero({ onNavigate, arrived }: { onNavigate: (page: string) => void; arrived: boolean }) {
  const reduceMotion = useReducedMotion();
  // Share of the photo, in %, still shown as a sketch
  // The opening scene ends on the real room, so from there the sketch draws itself over it
  const split = useMotionValue(reduceMotion ? REST : arrived ? 100 : 0);
  const intro = useRef<AnimationPlaybackControls>();
  const left = useMotionTemplate`${split}%`;
  const clipPath = useMotionTemplate`inset(0 ${useTransform(split, (v) => 100 - v)}% 0 0)`;

  useEffect(() => {
    if (reduceMotion || !arrived) return;
    intro.current = animate(split, REST, { duration: 2.2, delay: 0.8, ease: [0.65, 0, 0.35, 1] });
    return () => intro.current?.stop();
  }, [reduceMotion, arrived, split]);

  const range = useRef<HTMLInputElement>(null);
  // Where a touch began, until it proves to be a sideways drag and not a scroll
  const touch = useRef<{ x: number; y: number } | null>(null);
  const moveTo = (value: number) => {
    intro.current?.stop();
    split.set(value);
  };
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const value = Math.min(100, Math.max(0, ((e.clientX - left) / width) * 100));
    moveTo(value);
    if (range.current) range.current.value = String(value);
  };

  return (
    // Fills the screen: the photo takes whatever height the text leaves
    <section className="flex flex-col h-screen supports-[height:100svh]:h-svh min-h-[36rem] pt-[76px]">
      <div id="hero-photo" className="relative flex-1 min-h-0 overflow-hidden">
        <img {...photo} alt="Sunlit living room with a leather sofa, white armchairs and a wall of framed photos" className={fit} />

        <motion.div style={{ clipPath }} className="absolute inset-0" aria-hidden>
          <Sketch />
        </motion.div>

        <motion.div style={{ left }} className="absolute inset-y-0 w-px bg-white pointer-events-none" aria-hidden>
          <span className="absolute top-[42%] lg:top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-white text-[#1c1812] shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
            <ChevronLeft size={18} className="-mr-0.5" />
            <ChevronRight size={18} className="-ml-0.5" />
          </span>
        </motion.div>
        {/* iPhones only drag a native slider by its thumb, so the whole photo follows the finger or mouse instead.
            The hidden slider stays for arrow keys and screen readers. Swiping up or down still scrolls the page */}
        <div
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse') e.currentTarget.setPointerCapture(e.pointerId);
            touch.current = e.pointerType === 'touch' ? { x: e.clientX, y: e.clientY } : null;
          }}
          onPointerMove={(e) => {
            if (!(e.buttons & 1)) return;
            const start = touch.current;
            if (start && Math.abs(e.clientX - start.x) <= Math.abs(e.clientY - start.y)) return;
            touch.current = null;
            follow(e);
          }}
          onPointerUp={follow}
          className="absolute inset-0 cursor-ew-resize touch-pan-y select-none"
        >
          <input
            ref={range}
            type="range"
            defaultValue={REST}
            onChange={(e) => moveTo(Number(e.target.value))}
            aria-label="Compare the sketch with the finished room"
            className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
          />
        </div>
      </div>

      {/* Stacked on phones, headline beside the rest on tablets, one even row on desktop */}
      <div className="px-6 md:px-12 pt-4 pb-7 md:pt-6 md:pb-8 md:grid md:grid-cols-[auto_1fr] md:gap-x-14 lg:py-3 lg:grid-cols-[1.25fr_1fr_1fr] lg:gap-8 lg:items-center lg:px-[max(4rem,calc((100vw-80rem)/2))]">
        <h1 className="md:row-span-2 md:self-center md:whitespace-nowrap lg:row-span-1 font-heading text-[2rem] leading-[1.05] md:text-display lg:text-title xl:text-display font-medium text-white">
          <span className="block overflow-hidden pb-1">
            <motion.span variants={rise} custom={0} initial="hidden" animate={arrived ? 'visible' : 'hidden'} className="block">Your Vision</motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span variants={rise} custom={1} initial="hidden" animate={arrived ? 'visible' : 'hidden'} className="block">
              Our <span className="text-[#a3b36d]">Craftsmanship</span>
            </motion.span>
          </span>
        </h1>
        <p className="font-body text-[13px] leading-normal md:text-copy text-[#CBD2A4] max-w-md text-balance mt-1 md:mt-0">
          Interior design studio in Jaipur, creating bespoke living spaces that reflect your story.
        </p>
        {/* On phones the right margin, and on tablets the stacking, leaves room for the floating WhatsApp button */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mr-14 mt-4 md:mr-0 md:flex-nowrap md:flex-col md:items-start md:gap-3 lg:mt-0 xl:flex-row xl:items-center xl:gap-6">
          <button
            onClick={() => onNavigate('Contact')}
            className="group inline-flex items-center gap-2 bg-[#CBD2A4] text-[#1c1812] hover:bg-white px-3.5 py-2.5 md:px-6 md:py-3 lg:px-5 lg:py-2.5 rounded-full font-body text-[13px] md:text-sm font-semibold transition-colors active:scale-95"
          >
            Start Your Project <ArrowRight size={16} className="hidden md:block group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => onNavigate('Portfolio')}
            className="font-body text-[13px] md:text-sm font-medium text-white pb-1 border-b border-[#829056] hover:border-white transition-colors"
          >
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
