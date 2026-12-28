import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { rise, sequence } from '../reveal';

const label = 'block text-sm text-[#CBD2A4]/70';
// 16px text: iPhones zoom the page when a smaller field is focused.
// The gradient is a line that draws across the bottom of the field on focus
const field =
  'w-full mt-1 py-2.5 bg-transparent border-b border-[#CBD2A4]/30 text-base text-white placeholder-[#CBD2A4]/40 focus:outline-none bg-[linear-gradient(#fff,#fff)] bg-no-repeat bg-left-bottom bg-[length:0%_2px] focus:bg-[length:100%_2px] transition-[background-size] duration-500';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // No backend: hand the enquiry to WhatsApp, where the visitor presses send.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || 'not given'}`,
      `Project: ${formData.projectType}`,
      '',
      formData.message,
    ].join('\n');
    window.open(`https://wa.me/918824417755?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full min-h-screen bg-[#1c1812] text-[#CBD2A4] selection:bg-[#829056] selection:text-white">
      <Breadcrumbs current="Contact" />
      <div className="max-w-[88rem] mx-auto px-6 md:px-12 lg:px-16 pt-3 pb-24 font-body text-copy grid gap-10 lg:gap-x-16 lg:grid-cols-[5fr_7fr]">
        <motion.div {...sequence} className="flex flex-col">
          <motion.h1 variants={rise} className="font-heading text-display text-white">Get In Touch</motion.h1>
          <motion.p variants={rise} className="max-w-md mt-3 lg:mt-5">
            Ready to transform your space? Fill out the form and we'll get back to you within 24 hours to schedule your
            complimentary consultation.
          </motion.p>
          <motion.dl {...sequence} className="mt-8 lg:mt-auto text-sm border-b border-[#CBD2A4]/15 md:grid md:grid-cols-2 md:gap-x-10 lg:block [&>div]:flex [&>div]:justify-between [&>div]:gap-6 [&>div]:py-3 xl:[&>div]:py-4 [&>div]:border-t [&>div]:border-[#CBD2A4]/15 [&_dt]:text-[#CBD2A4]/70 [&_dd]:text-right [&_dd]:text-white [&_dd]:leading-6 [&_a]:transition-colors hover:[&_a]:text-[#CBD2A4]">
            <motion.div variants={rise}>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+919024751178" className="block">+91 9024751178</a>
                <a href="tel:+918824417755" className="block">+91 8824417755</a>
              </dd>
            </motion.div>
            <motion.div variants={rise}>
              <dt>Email</dt>
              <dd><a href="mailto:thecraftings2024@gmail.com">thecraftings2024@gmail.com</a></dd>
            </motion.div>
            <motion.div variants={rise}>
              <dt>Studio</dt>
              <dd>14 Govind Vihar, Gajsinghpura<br />Gopalpura Bypass, Jaipur</dd>
            </motion.div>
            <motion.div variants={rise}>
              <dt>Hours</dt>
              <dd>Mon to Fri, 9 AM to 6 PM<br />Weekends, 9 AM to 2 PM</dd>
            </motion.div>
          </motion.dl>
        </motion.div>

        <motion.form {...sequence} onSubmit={handleSubmit} className="glow bg-[#14110d] p-6 md:p-10 grid md:grid-cols-2 gap-x-8 gap-y-6 md:gap-y-8">
          <motion.div variants={rise}>
            <label htmlFor="name" className={label}>Full name *</label>
            <input type="text" id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className={field} />
          </motion.div>
          <motion.div variants={rise}>
            <label htmlFor="phone" className={label}>Phone number</label>
            <input type="tel" id="phone" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} className={field} />
          </motion.div>
          <motion.div variants={rise}>
            <label htmlFor="email" className={label}>Email address *</label>
            <input type="email" id="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className={field} />
          </motion.div>
          <motion.div variants={rise}>
            <label htmlFor="projectType" className={label}>Project type *</label>
            <div className="relative">
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                required
                className={`${field} pr-8 appearance-none cursor-pointer [&>option]:bg-[#1c1812]`}
              >
                <option value="">Select one</option>
                <option value="residential">Residential Design</option>
                <option value="commercial">Commercial Space</option>
                <option value="renovation">Full Renovation</option>
                <option value="kitchens">Modular Kitchens</option>
                <option value="styling">Styling & Art Curation</option>
              </select>
              <ChevronDown size={18} className="absolute right-1 top-1/2 -translate-y-1/2 text-[#CBD2A4]/70 pointer-events-none" />
            </div>
          </motion.div>
          <motion.div variants={rise} className="md:col-span-2">
            <label htmlFor="message" className={label}>Project details *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className={`${field} resize-none`}
              placeholder="Tell us about your space and vision"
            />
          </motion.div>
          <motion.div variants={rise} className="md:col-span-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="submit"
              className="group shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#CBD2A4] text-[#1c1812] hover:bg-white text-sm font-semibold transition-colors active:scale-95"
            >
              Send on WhatsApp <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <p role="status" className="text-sm text-[#CBD2A4]">
              {isSubmitted && (
                <motion.span initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="block">
                  WhatsApp opened with your message. Press send there to reach us.
                </motion.span>
              )}
            </p>
          </motion.div>
        </motion.form>
      </div>
    </div>
  );
}
