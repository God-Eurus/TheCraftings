import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SnowBank } from './Christmas';
import { isChristmas } from '../christmas';

// 1. Define the Prop Types here
interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

// 2. Add ': NavigationProps' after the props destructuring
const Navigation = ({ currentPage, onNavigate }: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // While the menu is open, the page behind it can't be scrolled, tapped or tabbed into
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const close = () => setIsMobileMenuOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const behind = document.querySelectorAll('main, main ~ *');

    document.body.style.overflow = 'hidden';
    behind.forEach((el) => el.setAttribute('inert', ''));
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', close);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      behind.forEach((el) => el.removeAttribute('inert'));
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', close);
      desktop.removeEventListener('change', close);
    };
  }, [isMobileMenuOpen]);

  const goTo = (page: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(page);
  };

  const navItems = ['Home', 'Portfolio', 'Services', 'About', 'Contact'];

  return (
    <>

      {/* layoutRoot: the bar is fixed, so the gliding underline must ignore page scroll */}
      <motion.nav
        layoutRoot
        className={`[view-transition-name:nav] fixed w-full top-0 left-0 right-0 z-[60] transition-all duration-300 ease-in-out px-6 md:px-12 lg:px-16 
          ${isScrolled ? 'py-4' : 'py-6'}
          ${isScrolled && !isMobileMenuOpen ? 'bg-stone-950/80 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => goTo('Home')}
            className="text-2xl font-heading font-semibold tracking-wider text-amber-50 relative z-50 transition-transform hover:scale-105"
          >
            The Craftings<span className="text-amber-400">.</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => onNavigate(item)}
                className={`relative group py-1 text-sm font-body tracking-wide transition-colors duration-300
                  ${currentPage === item ? 'text-amber-200' : 'text-stone-300 hover:text-white'}
                `}
              >
                {item}
                {currentPage === item
                  ? <motion.span layoutId="nav-underline" transition={{ duration: 0.4, ease: 'easeOut' }} className="absolute bottom-0 left-0 w-full h-px bg-amber-400" />
                  : <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full" />}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button 
              onClick={() => onNavigate('Contact')}
              className="bg-amber-600/20 hover:bg-amber-600 text-amber-100 hover:text-white border border-amber-600/50 px-6 py-2 rounded-full text-xs font-body font-medium tracking-wide transition-all duration-300 backdrop-blur-sm"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile toggle: two lines that cross into an X */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative w-11 h-11 -my-1.5 -mr-2.5 text-white"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className={`absolute left-2.5 right-2.5 top-1/2 h-0.5 -mt-px rounded bg-current transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45' : '-translate-y-1'}`} />
            <span className={`absolute left-2.5 right-2.5 top-1/2 h-0.5 -mt-px rounded bg-current transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45' : 'translate-y-1'}`} />
          </button>
        </div>
        {/* How far down the page you are */}
        <motion.span
          style={{ scaleX: scrollYProgress }}
          className={`absolute bottom-0 inset-x-0 h-0.5 bg-[#a3b36d] origin-left ${isMobileMenuOpen ? 'invisible' : ''}`}
          aria-hidden
        />
      </motion.nav>

      {/* Mobile menu: unrolls from the top, under the bar. Kept outside <nav>, whose blur would trap a fixed child */}
      <div
        id="mobile-menu"
        className={`[view-transition-name:menu] lg:hidden fixed inset-0 z-[55] flex flex-col bg-[#1c1812] px-6 md:px-12 pt-24 pb-8 overflow-y-auto overscroll-contain
          transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none
          ${isMobileMenuOpen ? '[clip-path:inset(0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'}`}
      >
        <ul className={isChristmas ? 'pb-[5.5rem]' : ''}>
          {navItems.map((item, i) => {
            const current = currentPage === item;
            return (
              <li key={item} className="border-b border-[#CBD2A4]/15">
                <button
                  onClick={() => goTo(item)}
                  aria-current={current ? 'page' : undefined}
                  style={{ transitionDelay: isMobileMenuOpen ? `${100 + i * 50}ms` : '0ms' }}
                  className={`w-full flex items-center justify-between py-4 text-left font-heading text-heading transition-[transform,opacity] duration-500 motion-reduce:transition-none
                    ${isMobileMenuOpen ? '' : 'translate-y-4 opacity-0'}
                    ${current ? 'text-[#a3b36d]' : 'text-white active:text-[#CBD2A4]'}`}
                >
                  {item}
                  {current
                    ? <span className="w-2 h-2 mr-1.5 rounded-full bg-[#a3b36d]" />
                    : <ArrowRight size={18} className="text-[#CBD2A4]/50" />}
                </button>
              </li>
            );
          })}
        </ul>

        <div
          className={`mt-auto font-body text-sm ${isChristmas
            ? `relative -mx-6 md:-mx-12 -mb-8 px-6 md:px-12 pt-5 pb-8 bg-[#2e281c] transition-transform duration-700 motion-reduce:transition-none ${isMobileMenuOpen ? '' : 'translate-y-16'}`
            : 'pt-10'}`}
        >
          {isChristmas && <SnowBank color="#2e281c" scale={1.4} />}
          <button
            onClick={() => goTo('Contact')}
            className="w-full py-4 rounded-full bg-[#CBD2A4] text-[#1c1812] font-semibold active:bg-white transition-colors"
          >
            Book Consultation
          </button>
          <div className="grid grid-cols-2 gap-3 mt-3 font-medium text-white">
            <a href="tel:+919024751178" className="flex items-center justify-center gap-2 py-3.5 rounded-full border border-[#CBD2A4]/30 active:bg-[#CBD2A4]/10">
              <Phone size={16} className="text-[#a3b36d]" /> Call
            </a>
            <a href="https://wa.me/918824417755?text=Hi%2C%20I%20want%20to%20connect." target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 py-3.5 rounded-full border border-[#CBD2A4]/30 active:bg-[#CBD2A4]/10">
              <MessageCircle size={16} className="text-[#a3b36d]" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
