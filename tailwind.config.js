/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F6F3',
        ink: '#141414',
        line: '#E3E0DA',
        mut: '#6B6B6B',
        indigo2: '#3B5BDB',
        verm: '#C84B31',
        moss: '#7FA086',
        sprout: '#B7CFB8',
        rootdark: '#5E7863',
        steel: '#7C8798',
        night: '#0E1720',
      },
      fontFamily: {
        serif: ['Fraunces', 'Noto Serif SC', 'Songti SC', 'serif'],
        sans: ['IBM Plex Sans', 'Noto Sans SC', 'PingFang SC', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Noto Sans SC', 'monospace'],
      },
    },
  },
  plugins: [],
};
