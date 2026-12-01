import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Cyan + deep navy theme for Helix IPTV; orange kept for CTAs/banner.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#ecfeff',
        navy: { DEFAULT: '#0a2540', light: '#14365e', dark: '#06182c' },
        brand: { DEFAULT: '#06b6d4', light: '#22d3ee', dark: '#0e7490' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
