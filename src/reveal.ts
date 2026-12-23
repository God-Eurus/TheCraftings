// Spread onto a motion element to fade it in once, as it scrolls into view
export const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -80px 0px' },
  transition: { duration: 0.6, ease: 'easeOut' },
} as const;

const ease = [0.22, 1, 0.36, 1] as const;

// For groups: spread `sequence` onto the parent, then give each child one of the variants below
export const sequence = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: '0px 0px -80px 0px' },
  variants: { hidden: {}, visible: { transition: { staggerChildren: 0.14 } } },
} as const;

export const rise = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
} as const;

// A hairline that draws itself from the left (pair with origin-left)
export const draw = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1, ease } },
} as const;

// A photo that settles from slightly zoomed in, inside an overflow-hidden frame
export const settle = {
  hidden: { scale: 1.2 },
  visible: { scale: 1, transition: { duration: 1.4, ease } },
} as const;

// Uncovers a photo from the bottom up, like a blind being raised
export const unveil = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease } },
} as const;
