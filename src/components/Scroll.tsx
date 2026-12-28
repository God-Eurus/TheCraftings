import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Moves one section into the next, using only transforms and opacity so scrolling stays smooth.
// `enter`: it grows to full size as it arrives. `leave`: it lags behind and darkens while the next one covers it.
// For sections about one screen tall
export function Scene({ enter, leave, children }: { enter?: boolean; leave?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress: arriving } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const { scrollYProgress: leaving } = useScroll({ target: ref, offset: ['end end', 'end start'] });
  const scale = useTransform(arriving, [0, 1], [0.92, 1]);
  const y = useTransform(leaving, [0, 1], [0, 160]);
  const shade = useTransform(leaving, [0, 1], [0, 0.7]);

  return (
    <div ref={ref} className="relative">
      <motion.div style={calm ? undefined : { ...(enter && { scale }), ...(leave && { y }) }} className="relative">
        {children}
        {leave && !calm && <motion.div style={{ opacity: shade }} className="absolute inset-0 z-20 bg-[#14110d] pointer-events-none" aria-hidden />}
      </motion.div>
    </div>
  );
}

// A photo or clip that drifts inside its overflow-hidden frame as the page scrolls
export function Drift({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={ref} className="w-full h-full">
      <motion.div style={calm ? undefined : { y, scale: 1.14 }} className="w-full h-full">{children}</motion.div>
    </div>
  );
}
