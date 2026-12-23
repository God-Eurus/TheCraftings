import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-20 border-t border-white/10 font-sans selection:bg-amber-900 selection:text-white">
      

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-[1fr_auto_auto] lg:grid-cols-3 gap-12 lg:gap-16 mb-16">
          
          {/* Column 1: Brand & tagline */}
          <div className="md:col-span-1">
            <h3 className="text-white font-heading text-4xl mb-6">The Craftings.</h3>
            <p className="text-sm leading-relaxed font-body font-light opacity-80">
              Crafting timeless, modern interiors that blend functionality, elegance, and comfort. We design spaces that tell your story.
            </p>
          </div>

          {/* Column 2: Navigation (New Addition for completeness) */}
          <div>
            <h4 className="text-white font-body text-xs font-semibold tracking-[0.2em] uppercase mb-6">Studio</h4>
            <ul className="space-y-4 text-sm font-body">
              {['Portfolio', 'Services', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="hover:text-amber-500 transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-amber-500 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-white font-body text-xs font-semibold tracking-[0.2em] uppercase mb-6">Contact</h4>
            <div className="space-y-4 text-sm font-body font-light">
              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-1 shrink-0 text-amber-600" />
                <div className="flex flex-col gap-2">
                  <a href="tel:+919024751178" className="hover:text-white transition-colors">+91 9024751178</a>
                  <a href="tel:+918824417755" className="hover:text-white transition-colors">+91 8824417755</a>
                </div>
              </div>
              <a href="mailto:thecraftings2024@gmail.com" className="flex items-start gap-3 hover:text-white transition-colors">
                <Mail size={16} className="mt-1 shrink-0 text-amber-600" />
                <span>thecraftings2024@gmail.com</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-amber-600" />
                <span>14 Govind Vihar, Gajsinghpura<br/>Gopalpura Bypass, Jaipur</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 uppercase tracking-widest font-body">
          <p>&copy; {new Date().getFullYear()} The Craftings. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
