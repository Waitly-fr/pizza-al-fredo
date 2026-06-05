import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#1E1E1E',
        'deep-gray': '#2B2B2B',
        tomato: '#D62828',
        'tomato-dark': '#B02020',
        cream: '#F6E7C8',
        'off-white': '#FFF8EA',
        basil: '#4A7C59',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(30,30,30,0.75) 0%, rgba(30,30,30,0.60) 60%, rgba(30,30,30,0.85) 100%)',
      },
    },
  },
  plugins: [],
}
export default config
