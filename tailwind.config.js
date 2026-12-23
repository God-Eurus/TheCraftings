/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        // Side-by-side layouts: desktops, and tablets or phones held sideways
        split: { raw: '(min-width: 1024px), (min-width: 640px) and (orientation: landscape)' },
      },
      // The site's type scale: each size grows from phone to desktop, so no md:/lg: sizes are needed
      fontSize: {
        display: ['clamp(2.25rem, 1.7rem + 2.2vw, 3.25rem)', '1.05'], // page titles, 36-52px
        title: ['clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem)', '1.1'], // section headings, 28-40px
        heading: ['clamp(1.5rem, 1.35rem + 0.65vw, 1.875rem)', '1.15'], // projects and services, 24-30px
        card: ['clamp(1.25rem, 1.15rem + 0.4vw, 1.5rem)', '1.25'], // small headings, 20-24px
        copy: ['clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem)', '1.625'], // paragraphs, 14-15px
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
