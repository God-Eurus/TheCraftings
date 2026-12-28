import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// Light snow over the whole site. Clicks pass through it. It falls over the open phone menu too, but behind the top bar
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  const calm = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    // Drawn at normal, not retina, resolution: soft flakes need no more, and it keeps phones smooth
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    // Positions are shares of the screen, so flakes stay spread out when it is resized
    const flakes = Array.from({ length: Math.min(80, Math.round(width / 12)) }, () => {
      const size = 0.8 + Math.random() * 2;
      return { x: Math.random(), y: Math.random(), size, speed: 12 + size * 14, sway: Math.random() * 6 };
    });

    let last = performance.now();
    let frame = requestAnimationFrame(function draw(now) {
      const seconds = Math.min((now - last) / 1000, 0.1);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#fff';
      for (const flake of flakes) {
        flake.y += (flake.speed * seconds) / height;
        if (flake.y > 1.02) {
          flake.y = -0.02;
          flake.x = Math.random();
        }
        ctx.globalAlpha = 0.25 + flake.size * 0.2;
        ctx.beginPath();
        ctx.arc(flake.x * width + Math.sin(now / 1500 + flake.sway) * 12, flake.y * height, flake.size, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [calm]);

  if (calm) return null;
  return <canvas ref={ref} className="[view-transition-name:snow] fixed inset-0 z-[58] w-full h-full pointer-events-none" aria-hidden />;
}

// [left %, height in px]
const trees = [[4, 34], [7, 52], [10.5, 40], [71, 36], [74, 56], [78, 44], [81, 30]];

// Turns the top edge of its parent into a snowdrift with a few pines behind it. `color` is the parent's background
export function SnowBank({ color, scale = 1 }: { color: string; scale?: number }) {
  return (
    <div style={{ height: 64 * scale }} className="absolute bottom-full inset-x-0 -mb-px overflow-hidden pointer-events-none" aria-hidden>
      {trees.map(([left, height]) => (
        <svg key={left} viewBox="0 0 40 60" style={{ left: `${left}%`, height: height * scale }} className="absolute bottom-2">
          <path d="M20 0 30 18H25L35 36H29L40 54H0L11 36H5L15 18H10Z" fill="#3f4d2b" />
          <path d="M20 0 30 18Q25 13 20 17 15 13 10 18Z" fill="#ece3cf" />
        </svg>
      ))}
      <svg viewBox="0 0 1440 28" preserveAspectRatio="none" className="absolute bottom-0 w-full h-5 lg:h-7">
        <path d="M0 14C160-6 320 2 520 14S860 26 1040 10 1320 2 1440 16V28H0Z" fill={color} />
      </svg>
    </div>
  );
}
