/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#050506',
          900: '#0B0B0E',
          850: '#121216',
          800: '#19191F',
          700: '#26262E',
        },
        silver: {
          50: '#F4F5F7',
          100: '#E2E4E9',
          200: '#C5C8D0',
          400: '#8E939E',
          600: '#555963',
        },
        titanium: {
          300: '#B8CDE0',
          400: '#8FB3D9',
          500: '#6A94C2',
        },
        tally: {
          500: '#D9383A',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '0.22em',
      },
      backgroundImage: {
        'film-grain':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
