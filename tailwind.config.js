/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:       '#0a0a0f',
        surface:  '#111118',
        border:   '#1e1e2e',
        teal:     '#00d4aa',
        gold:     '#c8a85c',
        navy:     '#1e3a5f',
        muted:    '#4a4a6a',
        textBase: '#e2e2f0',
        textSub:  '#8888aa',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
