/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: '#0a0a0b',
        'bg-elevated': '#111113',
        'bg-card': '#161518',
        'bg-card-hover': '#1c1b20',
        border: '#1f1f23',
        'border-muted': '#2a282f',
        accent: '#a78bfa',
        'accent-light': '#c4b5fd',
        'accent-lighter': '#ddd6fe',
        'accent-dark': '#8b5cf6',
        'accent-darker': '#7c3aed',
        'accent-soft': 'rgba(167, 139, 250, 0.12)',
        violet: '#818cf8',
        'violet-soft': 'rgba(129, 140, 248, 0.15)',
        fuchsia: '#d946ef',
        'fuchsia-soft': 'rgba(217, 70, 239, 0.08)',
        slate: '#94a3b8',
        'slate-light': '#cbd5e1',
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundSize: {
        '200': '200% 200%',
      },
      boxShadow: {
        'accent': '0 10px 40px rgba(167, 139, 250, 0.25)',
        'accent-sm': '0 0 20px rgba(167, 139, 250, 0.15)',
        'accent-glow': '0 0 40px rgba(167, 139, 250, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.25)',
        'card-hover': '0 12px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(167, 139, 250, 0.1)',
      },
    },
  },
  plugins: [],
};
