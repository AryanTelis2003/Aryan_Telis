/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: {
          black: '#050611',
          navy: '#0A1024',
          surface: '#0E1632',
        },
        nebula: {
          violet: '#8B5CF6',
          purple: '#A855F7',
          cyan: '#22D3EE',
          blue: '#60A5FA',
        },
        ink: {
          primary: '#F8FAFC',
          muted: '#A5B4CF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sora: ['"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        tech: ['"Orbitron"', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 24px rgba(34, 211, 238, 0.22)',
        'neon-violet': '0 0 28px rgba(139, 92, 246, 0.25)',
        glass: '0 12px 44px rgba(5, 6, 17, 0.65), inset 0 1px 0 rgba(248, 250, 252, 0.08)',
      },
      backgroundImage: {
        'nebula-gradient':
          'linear-gradient(135deg, #22D3EE 0%, #60A5FA 42%, #8B5CF6 75%, #A855F7 100%)',
      },
    },
  },
  plugins: [],
};
