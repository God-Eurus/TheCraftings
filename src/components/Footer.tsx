import { motion } from 'framer-motion';
import { draw, reveal, rise, sequence } from '../reveal';
import { SnowBank } from './Christmas';
import { isChristmas } from '../christmas';

const heading = 'font-heading text-card text-[#1c1812] mb-2';
const link = 'block w-fit py-1.5 underline-offset-4 decoration-1 hover:underline hover:text-[#1c1812] transition-colors';

export default function Footer() {
  return (
    <footer className="relative bg-[#ece3cf] font-body text-sm text-[#1c1812]/75 selection:bg-[#829056] selection:text-white">
      {isChristmas && <SnowBank color="#ece3cf" />}
      <div className="max-w-[88rem] mx-auto px-6 lg:px-16 pt-12 lg:pt-16 pb-8">
        <div className="grid gap-10 xl:grid-cols-[1fr_auto] xl:gap-16">
          <motion.p {...reveal} className="font-heading text-title text-[#1c1812] max-w-sm text-balance">We design spaces that tell your story.</motion.p>

          {/* Phone: links and hours share a row, contact and address get a full row each */}
          <motion.div {...sequence} className="grid grid-cols-2 gap-x-6 gap-y-8 md:flex md:justify-between xl:gap-x-12">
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

            <motion.div variants={rise} className="col-span-2">
              <h2 className={heading}>Contact</h2>
              <a href="tel:+919024751178" className={link}>+91 9024751178</a>
              <a href="tel:+918824417755" className={link}>+91 8824417755</a>
              <a href="mailto:thecraftings2024@gmail.com" className={link}>thecraftings2024@gmail.com</a>
            </motion.div>

            <motion.div variants={rise} className="col-span-2">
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
        <motion.div {...sequence} className="relative mt-10 lg:mt-14 pt-6 sm:flex sm:items-baseline sm:gap-6">
          <motion.span variants={draw} className="absolute top-0 inset-x-0 h-px bg-[#1c1812]/20 origin-left" aria-hidden />
          <a href="#Home" className="font-heading text-card text-[#1c1812]">The Craftings.</a>
          <p className="mt-1 sm:mt-0 text-xs">&copy; {new Date().getFullYear()} All rights reserved.</p>
          {isChristmas && <p className="mt-1 sm:mt-0 text-xs font-medium text-[#a8322a]">Merry Christmas and a happy New Year</p>}
        </motion.div>
      </div>
    </footer>
  );
}
