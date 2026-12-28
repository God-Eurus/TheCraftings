import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fit, photo } from '../heroPhoto';

// Small copies of the studio's own project photos
const works = ['passage', 'chandelier', 'dining', 'balcony', 'entrance', 'store', 'kitchen', 'mirror', 'boutique', 'panels', 'fitting-room', 'sign']
  .map((name) => `/images/wall/${name}.jpg`);

const dive = [0.88, 0, 0.22, 1] as const; // barely moves at first, then rushes in and lands softly
const land = [0.16, 1, 0.3, 1] as const;

const LENGTH = 3.6; // seconds from the first photo to the banner

interface Tile { src: string | null; x: number; y: number; w: number; h: number } // src null: the banner itself
interface Column { tiles: Tile[]; drift: number }
interface Shot { left: number; top: number; width: number; height: number; scale: number; columns: Column[] }

// A wall of photos laid out around the banner at the banner's real size and place, so that zooming in to full
// size lands exactly on the page
function hang(frame: DOMRect): Shot {
  const { left, top, width, height } = frame;
  const upright = window.innerHeight > window.innerWidth;
  const scale = upright ? 0.5 : 0.36;
  const gap = width * (upright ? 0.035 : 0.022);
  const reach = window.innerHeight / scale / 2 + width * 0.3; // how far up and down the wall has to go
  // Each column starts three photos further on than its neighbour, which keeps copies of a photo well apart
  const src = (column: number, row: number) => works[(((column * 3 + row) % works.length) + works.length) % works.length];

  // Middle column: the banner, with rows of photos above and below it
  const across = upright ? 1 : 3;
  const w = (width - gap * (across - 1)) / across;
  const h = w * 1.25;
  const middle: Tile[] = [{ src: null, x: 0, y: 0, w: width, h: height }];
  for (let row = 0; height / 2 + row * (h + gap) < reach; row++) {
    for (let i = 0; i < across; i++) {
      const x = i * (w + gap);
      middle.push({ src: src(i, -row - 1), x, y: -(row + 1) * (h + gap), w, h }, { src: src(i, row), x, y: height + gap + row * (h + gap), w, h });
    }
  }

  // Side columns, each hung at its own height
  const side = (n: number, right: boolean): Column => {
    const sw = upright ? width * 0.8 : w;
    const sh = sw * 1.25;
    const x = right ? width + gap + n * (sw + gap) : -(n + 1) * (sw + gap);
    const tiles: Tile[] = [];
    // Counted from the banner's height, so the rows match the middle column's
    const start = height / 2 - sh * (0.35 + 0.3 * n);
    for (let row = -Math.ceil(reach / (sh + gap)); start + row * (sh + gap) < height / 2 + reach; row++) {
      tiles.push({ src: src(right ? across + n : -n - 1, row), x, y: start + row * (sh + gap), w: sw, h: sh });
    }
    return { tiles, drift: (n % 2 ? -1 : 1) * (right ? -1 : 1) * width * 0.24 };
  };
  const sides = upright ? 1 : 3;
  const columns = [{ tiles: middle, drift: width * 0.12 }];
  for (let n = 0; n < sides; n++) columns.push(side(n, false), side(n, true));
  return { left, top, width, height, scale, columns };
}

// Opening scene: a dark gallery wall of the studio's projects drifts by behind its name, then the visitor moves in
// on one photo until it is the banner on the Home page.
// onArrive: the page comes into view. onDone: the scene is over
export default function Entrance({ onArrive, onDone }: { onArrive: () => void; onDone: () => void }) {
  const [shot, setShot] = useState<Shot | null>(null);

  useEffect(() => {
    let gone = false;
    const frame = document.getElementById('hero-photo');
    const banner = frame?.querySelector('img');
    if (!frame || !banner) return onDone();

    // The banner must be ready. The wall gets a moment longer, but starts without any photo that is late
    const wall = Promise.race([
      Promise.allSettled(works.map((src) => Object.assign(new Image(), { src }).decode())),
      new Promise((resolve) => setTimeout(resolve, 2500)),
    ]);
    Promise.all([banner.decode(), document.fonts.ready, wall]).then(
      () => { if (!gone) setShot(hang(frame.getBoundingClientRect())); },
      () => { if (!gone) onDone(); },
    );
    return () => { gone = true; };
  }, [onDone]);

  // A slow photo must not keep anyone waiting
  useEffect(() => {
    const timer = shot ? setTimeout(onArrive, (LENGTH - 0.75) * 1000) : setTimeout(onDone, 4000);
    return () => clearTimeout(timer);
  }, [shot, onArrive, onDone]);

  // The page behind must not scroll away meanwhile
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const leave = (delay: number, duration = 0.5) => ({ initial: { opacity: 1 }, animate: { opacity: shot ? 0 : 1 }, transition: { duration, delay } });
  const dissolve = leave(LENGTH - 0.8, 0.5);

  return (
    <div className="fixed inset-0 z-[80] overflow-hidden text-[#f6efdf]">
      <motion.div {...dissolve} className="absolute inset-0 bg-[#100d09]" />

      {shot && (
        <motion.div
          style={{ left: shot.left, top: shot.top, width: shot.width, height: shot.height }}
          initial={{
            x: window.innerWidth / 2 - (shot.left + shot.width / 2),
            y: window.innerHeight / 2 - (shot.top + shot.height / 2),
            scale: shot.scale,
          }}
          animate={{ x: 0, y: 0, scale: 1 }}
          transition={{ duration: LENGTH, ease: dive }}
          onAnimationComplete={onDone}
          className="absolute"
          aria-hidden
        >
          {shot.columns.map(({ tiles, drift }, c) => (
            <motion.div key={c} initial={{ y: drift }} animate={{ y: 0 }} transition={{ duration: LENGTH, ease: [0.3, 0.3, 0.3, 1] }} className="absolute inset-0">
              {tiles.map(({ src, x, y, w, h }, i) => {
                // Photos come up out of the dark from the middle of the wall outwards
                const far = Math.hypot(x + w / 2 - shot.width / 2, y + h / 2 - shot.height / 2) / shot.width;
                return (
                  <motion.div key={i} {...(src ? dissolve : {})} style={{ left: x, top: y, width: w, height: h }} className="absolute">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1.1, delay: Math.min(far * 0.32, 0.8), ease: land }}
                      className="relative w-full h-full overflow-hidden"
                    >
                      {src ? <img src={src} alt="" className="w-full h-full object-cover" /> : <img {...photo} alt="" className={fit} />}
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* The gallery's lights are low while the name is up */}
      <motion.div {...leave(LENGTH * 0.45, 1)} className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,13,9,0.62),rgba(16,13,9,0.36)_50%,rgba(16,13,9,0.8))]" />

      <motion.div {...leave(LENGTH * 0.45, 0.45)} className="absolute inset-0 grid place-content-center text-center">
        <p className="overflow-hidden pb-[0.12em] font-heading font-medium leading-none tracking-[-0.01em] text-[clamp(3rem,7.5vw,7rem)]">
          <motion.span initial={{ y: '115%' }} animate={{ y: '0%' }} transition={{ duration: 1.2, delay: 0.15, ease: land }} className="block">
            The Craftings
          </motion.span>
        </p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.6 }} className="mt-2 font-body text-sm md:text-base text-[#e4e8cd]">
          Interior Design Studio, Jaipur
        </motion.p>
      </motion.div>

      <motion.button
        onClick={onDone}
        {...leave(LENGTH * 0.6, 0.3)}
        className="absolute right-3 lg:right-[3.25rem] top-4 px-3 py-3 font-body text-xs md:text-sm text-white/80 hover:text-white underline-offset-4 hover:underline transition-colors"
      >
        Skip
      </motion.button>
    </div>
  );
}
