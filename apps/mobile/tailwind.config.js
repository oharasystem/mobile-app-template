/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',
        'primary-deep': '#4338CA',
        'primary-soft': '#EEF2FF',
        accent: '#0EA5E9',
        'accent-soft': '#E0F2FE',
        background: '#F8FAFC',
        surface: '#FFFFFF',
        ink: '#0F172A',
        'ink-soft': '#475569',
        muted: '#94A3B8',
        line: '#E2E8F0',
      },
    },
  },
  plugins: [],
};
