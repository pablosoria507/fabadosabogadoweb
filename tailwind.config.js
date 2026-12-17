export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#101D32', deep: '#0A1322', soft: '#1A2A45' },
        gold: { DEFAULT: '#C6A568', light: '#DCC795', ink: '#8A6A2F' }, // ink = dorado oscuro legible sobre fondo claro
        ivory: '#F8F7F4',
        ink: '#2B2F36',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
}
