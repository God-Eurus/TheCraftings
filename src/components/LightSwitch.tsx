import { useState } from 'react';
import { motion } from 'framer-motion';
import { reveal } from '../reveal';

// x and y are fractions of the full 9:16 photo; place is where the note opens
const DETAILS = [
  { x: 0.8, y: 0.275, label: 'Cove lighting', text: 'You see the glow, not the source.', place: 'top-full right-0' },
  { x: 0.56, y: 0.43, label: 'Fluted glass cabinet', text: 'Lit from inside, soft from outside.', place: 'top-full left-1/2 -translate-x-1/2' },
  { x: 0.8, y: 0.655, label: 'Curved chairs', text: 'Rounded backs that follow the table.', place: 'bottom-full right-0' },
];

const Screw = ({ turn }: { turn: string }) => (
  <span className="w-2 h-2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#b9b2a3_60%,#8d8678)] shadow-[0_1px_1px_rgba(0,0,0,0.35)] grid place-items-center">
    <span className={`w-1.5 h-px bg-[#5d574b] ${turn}`} />
  </span>
);

// Two frames of the same clip, just before and after the ceiling lights come on.
export default function LightSwitch() {
  const [on, setOn] = useState(false);
  const [detail, setDetail] = useState<number | null>(null);
  const lit = on ? 'opacity-100' : 'opacity-0';

  return (
    // One screen tall. Photo on top on phones and upright tablets, beside the text from `split` up
    <section className="relative isolate overflow-hidden bg-[#0c0a08] h-screen supports-[height:100svh]:h-svh min-h-[38rem] pt-[68px] split:pt-0 split:h-auto split:min-h-screen split:supports-[height:100svh]:min-h-svh flex flex-col split:grid split:grid-cols-[minmax(0,1fr)_60%]">
      {/* Light spilling out of the photo onto the wall beside it */}
      <div className={`absolute inset-0 -z-10 bg-[#3a2d1a] transition-opacity duration-700 ${lit}`} />
      <div className={`absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_60%_20%,rgba(255,200,110,0.35),transparent_60%)] transition-opacity duration-700 ${lit}`} />

      <div className="relative grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-x-6 md:gap-x-12 gap-y-3 px-6 md:px-12 pt-6 md:pt-10 pb-20 md:pb-12 split:flex split:flex-col split:items-start split:justify-between split:gap-4 split:pt-24 split:pb-8 lg:pl-16">
        <div className="contents split:block">
          <motion.h2 {...reveal} className="col-start-2 row-start-1 font-heading text-title text-white">
            Light changes <br />everything
          </motion.h2>
          <motion.p {...reveal} className="col-start-2 row-start-2 split:mt-5 font-body text-copy text-[#CBD2A4] max-w-md">
            We plan the lighting along with the furniture, so a room works in the day and glows at night.
          </motion.p>
        </div>

        <div className="col-start-1 row-start-1 row-span-2 flex flex-col items-center split:flex-row gap-3 split:gap-6">
          <div
            className={`flex flex-col items-center gap-2 px-3 py-2 rounded-[10px] bg-[linear-gradient(145deg,#fbf8f0,#ddd6c7)] shadow-[inset_0_1px_0_#fff,inset_0_-2px_3px_rgba(90,75,50,0.3),0_2px_3px_rgba(0,0,0,0.5),0_18px_36px_rgba(0,0,0,0.5)] transition-[filter] duration-700 ${on ? '' : 'brightness-[0.62]'}`}
          >
            <Screw turn="rotate-[35deg]" />
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label="Dining room lights"
              onClick={() => setOn(!on)}
              className="relative w-[52px] h-[84px] p-1 rounded-md bg-[#2b261d] shadow-[inset_0_2px_5px_rgba(0,0,0,0.9),0_1px_0_#fff] [perspective:260px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#829056]"
            >
              {/* Rocker: the pressed half falls into shade, the raised half catches light */}
              <span
                className={`relative block w-full h-full rounded-[3px] transition-transform duration-150 ease-out ${
                  on ? '[transform:rotateX(11deg)]' : '[transform:rotateX(-11deg)]'
                }`}
              >
                <span className={`absolute inset-0 rounded-[3px] transition-opacity duration-150 bg-[linear-gradient(to_bottom,#fffdf7_0%,#f3eddf_47%,#d8d0bf_52%,#b7ae9b_100%)] shadow-[0_-3px_0_#cfc7b5] ${on ? 'opacity-0' : ''}`} />
                <span className={`absolute inset-0 rounded-[3px] transition-opacity duration-150 bg-[linear-gradient(to_bottom,#b7ae9b_0%,#d8d0bf_48%,#f3eddf_53%,#fffdf7_100%)] shadow-[0_4px_0_#cfc7b5,0_9px_8px_rgba(0,0,0,0.55)] ${on ? '' : 'opacity-0'}`} />
                <span className="absolute left-1/2 top-2.5 h-2 w-[2px] -translate-x-1/2 rounded bg-[#8d8472]" />
                <span className="absolute left-1/2 bottom-2.5 h-2 w-2 -translate-x-1/2 rounded-full border-[1.5px] border-[#8d8472]" />
                {/* Pilot light that helps you find a real switch in the dark */}
                <span
                  className={`absolute left-1/2 top-6 h-1 w-2.5 -translate-x-1/2 rounded-full transition-all duration-300 ${
                    on ? 'bg-[#a89f8c]' : 'motion-safe:animate-pulse bg-[#ff6a3d] shadow-[0_0_10px_3px_rgba(255,106,61,0.75)]'
                  }`}
                />
              </span>
            </button>
            <Screw turn="-rotate-[20deg]" />
          </div>
          {/* Both captions share one cell, so changing them never moves the text beside the switch */}
          <p className="grid text-center split:text-left font-body text-sm split:font-heading split:text-card text-[#CBD2A4]" aria-hidden>
            <span className={`[grid-area:1/1] ${on ? 'invisible' : ''}`}>Flip the switch</span>
            <span className={`[grid-area:1/1] ${on ? '' : 'invisible'}`}>Lights on</span>
          </p>
        </div>

        {/* Lights up with the room; linked to the points on the photo. Smaller screens get the notes on the photo instead */}
        <ul className="hidden split:block w-full max-w-md">
          {DETAILS.map((d, i) => (
            <li
              key={d.label}
              onMouseEnter={() => setDetail(i)}
              onMouseLeave={() => setDetail(null)}
              className="relative border-t border-[#CBD2A4]/20 py-2.5 font-body"
            >
              <span className={`absolute -top-px left-0 h-px w-full bg-[#f0d694] origin-left transition-transform duration-500 ${on && detail === i ? 'scale-x-100' : 'scale-x-0'}`} />
              <div className={`transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-60'}`} style={{ transitionDelay: on ? `${400 + i * 150}ms` : '0ms' }}>
                <p className="text-copy font-medium text-white">{d.label}</p>
                <p className="text-sm text-[#CBD2A4] mt-0.5">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="order-first split:order-none relative flex-1 min-h-0 overflow-hidden [container-type:size]">
        {/* Works like object-cover, but as a full 9:16 box, so the details stay on their spots */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[40%] -translate-y-[40%] w-[max(100%,56.25cqh)] aspect-[9/16]">
          <img
            src="/images/dining-lights-off.jpg"
            alt="Dining room with a round black table, upholstered chairs and a glass wall cabinet"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover brightness-[0.42]"
          />
          <img
            src="/images/dining-lights-on.jpg"
            alt=""
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${lit}`}
          />

          {DETAILS.map((d, i) => (
            <div
              key={d.label}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${detail === i ? 'z-20' : 'z-10'} ${on ? 'opacity-100 scale-100' : 'opacity-0 scale-50 invisible'}`}
              style={{ left: `${d.x * 100}%`, top: `${d.y * 100}%`, transitionDelay: on ? `${400 + i * 150}ms` : '0ms' }}
              onMouseEnter={() => setDetail(i)}
              onMouseLeave={() => setDetail(null)}
            >
              <button
                type="button"
                aria-label={`${d.label}: ${d.text}`}
                onFocus={() => setDetail(i)}
                onBlur={() => setDetail(null)}
                onClick={() => setDetail(i)}
                className="grid place-items-center w-11 h-11"
              >
                <span className={`grid place-items-center w-7 h-7 rounded-full border border-white bg-black/35 transition-transform duration-300 ${detail === i ? 'scale-125' : ''}`}>
                  <span className="w-2 h-2 rounded-full bg-white" />
                </span>
              </button>
              <div
                className={`split:hidden absolute ${d.place} w-56 p-4 bg-[#1c1812] font-body text-left transition-opacity duration-300 ${
                  detail === i ? 'opacity-100' : 'opacity-0 invisible'
                }`}
              >
                <p className="text-sm font-medium text-white">{d.label}</p>
                <p className="text-sm leading-relaxed text-[#CBD2A4] mt-1">{d.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
