/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#141414',
        foreground: '#ffffff',
        primary: '#E50914',
        secondary: '#2a2a2a',
        muted: '#777777',
        accent: '#e5e5e5',
        popover: '#181818',
        'popover-foreground': '#e5e5e5',
        input: '#2a2a2a',
        ring: '#E50914',
        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',
        'muted-foreground': '#bcbcbc',
        'accent-foreground': '#141414',
        'secondary-foreground': '#ffffff',
        'primary-foreground': '#141414',
      },
      keyframes: {
        'in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'out': {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.95)' },
        },
      },
      animation: {
        'in': 'in 200ms ease-out',
        'out': 'out 200ms ease-in',
      },
    },
  },
  plugins: [],
}
