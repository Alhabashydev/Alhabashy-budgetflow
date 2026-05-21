import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        app: {
          bg: '#08080A',
          panel: '#101014',
          elevated: '#16161B',
          line: 'rgba(255,255,255,0.085)',
          muted: '#A1A1AA',
          faint: '#71717A',
          indigo: '#5E6AD2',
          indigoSoft: 'rgba(94,106,210,0.16)',
          success: '#7DD3A8',
          warning: '#EABF6A',
          orange: '#F59E72',
          danger: '#F87171',
        },
      },
      boxShadow: {
        soft: '0 22px 70px rgba(0,0,0,0.42)',
        card: '0 1px 0 rgba(255,255,255,0.035) inset, 0 12px 36px rgba(0,0,0,0.24)',
      },
    },
  },
  plugins: [],
};

export default config;
