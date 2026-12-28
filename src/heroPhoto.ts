const PHOTO = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&auto=format&fit=crop';
// The banner, its pencil sketch and the opening scene all use this photo, so every copy must load and crop identically
export const photo = {
  src: `${PHOTO}&w=2574`,
  srcSet: `${PHOTO}&w=1200 1200w, ${PHOTO}&w=1800 1800w, ${PHOTO}&w=2574 2574w`,
  sizes: '(max-width: 1023px) 160vw, 100vw',
};
// Slightly larger than the frame, so the blurred copy's soft edges stay out of sight
export const fit = 'absolute -inset-3 max-w-none w-[calc(100%+1.5rem)] h-[calc(100%+1.5rem)] object-cover object-[56%_60%]';
