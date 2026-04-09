export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: '#111827',
        surfaceSoft: '#1f2937',
        primary: '#8b5cf6',
        primarySoft: '#a78bfa',
        accent: '#38bdf8',
        accentSoft: '#7dd3fc',
        glass: 'rgba(255, 255, 255, 0.12)',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.18)',
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 32px 80px rgba(59, 130, 246, 0.12)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top, rgba(59, 130, 246, 0.22), transparent 30%), radial-gradient(circle at 20% 90%, rgba(236, 72, 153, 0.12), transparent 25%)',
      },
    },
  },
  plugins: [],
}
