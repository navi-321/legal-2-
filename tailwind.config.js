/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'slate': '#F8FAFC',
        'navy': '#1E293B',
        'navy-light': '#475569',
        'navy-muted': '#94A3B8',
        'sage': '#64748B',
        'emerald': '#10B981',
        'emerald-light': '#34D399',
        'obsidian': '#0F172A',
        'pearl': '#FFFFFF',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      fontSize: {
        '2xs': '0.6875rem',
      },
      letterSpacing: {
        'editorial': '0.14em',
        'wide-xl': '0.2em',
      },
      borderRadius: {
        'editorial': '2px',
      },
    },
  },
  plugins: [],
};