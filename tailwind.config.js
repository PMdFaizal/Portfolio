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
        accent: '#28d7c5',
        'accent-light': '#8df3e6',
        'accent-lighter': '#c7f9f3',
        'accent-dark': '#1fb9a9',
        'accent-darker': '#119989',
        'accent-soft': 'rgba(40, 215, 197, 0.12)',
        violet: '#ff8a3d',
        'violet-soft': 'rgba(255, 138, 61, 0.15)',
        fuchsia: '#ffbe54',
        'fuchsia-soft': 'rgba(255, 190, 84, 0.08)',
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
        'accent': '0 10px 40px rgba(40, 215, 197, 0.25)',
        'accent-sm': '0 0 20px rgba(40, 215, 197, 0.15)',
        'accent-glow': '0 0 40px rgba(40, 215, 197, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.25)',
        'card-hover': '0 12px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(40, 215, 197, 0.1)',
      },
    },
  },
  plugins: [],
};
