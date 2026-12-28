import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { draw, rise, sequence } from '../reveal';
import { SnowBank } from './Christmas';
import { isChristmas } from '../christmas';

const heading = 'font-heading text-card text-[#1c1812] mb-2';
const link = 'block w-fit py-1.5 underline-offset-4 decoration-1 hover:underline hover:text-[#1c1812] transition-colors';

export default function Footer() {
  // The footer sits on screen behind the page all along, so its entrance waits for the page's end to pass
  const pageEnd = useRef<HTMLDivElement>(null);
  const uncovered = useInView(pageEnd, { once: true, margin: '0px 0px -160px 0px' });
  const group = { variants: sequence.variants, initial: 'hidden', animate: uncovered ? 'visible' : 'hidden' };

  return (
    <>
    <div ref={pageEnd} />
    <footer
      // Tabbing to a link that is still covered has to uncover it
      onFocus={(e) => {
        const end = pageEnd.current;
        if (end && e.target.getBoundingClientRect().top < end.getBoundingClientRect().top) end.scrollIntoView();
      }}
      // Stays put while the page slides off it. The rem values must be at least the footer's height:
      // on screens shorter than that, it hangs below the edge so its top can still be reached
      className={`motion-safe:sticky bottom-[min(0px,calc(100svh-43rem))] md:bottom-[min(0px,calc(100svh-36rem))] bg-[#1c1812] ${isChristmas ? 'pt-16' : ''}`}
    >
    <div className="relative bg-[#ece3cf] font-body text-[13px] md:text-sm text-[#1c1812]/75 selection:bg-[#829056] selection:text-white">
      {isChristmas && <SnowBank color="#ece3cf" />}
      <div className="max-w-[88rem] mx-auto px-6 md:px-12 lg:px-16 pt-8 md:pt-12 lg:pt-16 pb-6 md:pb-8">
        <div className="grid gap-7 md:gap-10 xl:grid-cols-[1fr_auto] xl:gap-16">
          <motion.p {...group} variants={rise} className="font-heading text-title text-[#1c1812] max-w-sm text-balance">We design spaces that tell your story.</motion.p>

          {/* Phone: two even columns, two rows */}
          <motion.div {...group} className="grid grid-cols-2 gap-x-6 gap-y-6 md:flex md:justify-between xl:gap-x-12">
            <motion.nav variants={rise} aria-label="Footer">
              <h2 className={heading}>Explore</h2>
              {['Portfolio', 'Services', 'About', 'Contact'].map((page) => (
                <a key={page} href={`#${page}`} className={link}>{page}</a>
              ))}
            </motion.nav>

            <motion.div variants={rise}>
              <h2 className={heading}>Hours</h2>
              <p className="py-1.5">Mon to Fri<br />9 AM to 6 PM</p>
              <p className="py-1.5">Weekends<br />9 AM to 2 PM</p>
            </motion.div>

            <motion.div variants={rise}>
              <h2 className={heading}>Contact</h2>
              <a href="tel:+919024751178" className={link}>+91 9024751178</a>
              <a href="tel:+918824417755" className={link}>+91 8824417755</a>
              <a href="mailto:thecraftings2024@gmail.com" className={`${link} md:whitespace-nowrap`}>thecraftings2024<wbr />@gmail.com</a>
            </motion.div>

            <motion.div variants={rise}>
              <h2 className={heading}>Studio</h2>
              <a
                href="https://www.google.com/maps/search/?api=1&query=14+Govind+Vihar+Gajsinghpura+Gopalpura+Bypass+Jaipur"
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                14 Govind Vihar, Gajsinghpura<br />Gopalpura Bypass, Jaipur
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Kept to the left so the floating WhatsApp button never covers it */}
        <motion.div {...group} className="relative mt-7 md:mt-10 lg:mt-14 pt-5 md:pt-6 sm:flex sm:items-baseline sm:gap-6">
          <motion.span variants={draw} className="absolute top-0 inset-x-0 h-px bg-[#1c1812]/20 origin-left" aria-hidden />
          <a href="#Home" className="font-heading text-card text-[#1c1812]">The Craftings.</a>
          <p className="mt-1 sm:mt-0 text-xs">&copy; {new Date().getFullYear()} All rights reserved.</p>
          {isChristmas && <p className="mt-1 mr-16 sm:m-0 text-xs font-medium text-[#a8322a]">Merry Christmas and a happy New Year</p>}
        </motion.div>
      </div>
    </div>
    </footer>
    </>
  );
}
