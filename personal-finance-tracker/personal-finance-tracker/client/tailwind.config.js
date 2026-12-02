export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        ink: { 950: '#0a0f1e', 900: '#0f1629', 800: '#151d35', 700: '#1e2847', 600: '#2a3659' },
        brand: { DEFAULT: '#7c6cff', soft: '#a99cff', deep: '#5b4bdb' },
        gain: '#34d399',
        loss: '#fb7185',
        gold: '#fbbf24',
      },
    },
  },
  plugins: [],
};
