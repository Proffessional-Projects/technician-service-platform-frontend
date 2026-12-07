import { fontFamily } from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--primary))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        primary: '#6666FF',
        secondary: '#EAF3F8',
        destructive: '#FF0000',
        warning: '#FFA500',
        lightGrey: '#D9D9D9',
        deereGreen: '#047C00',
        SteelGray: '#797979',
        greyWhite: '#E7E7E7',
        millionGrey: '#9A9A9A',
        grimGrey: '#E3DBDB',
        youngNight: '#232323',
        teleGrey: '#b3b3ff',
        ironGrey: '#444444',
        signalWhite: '#F0F0FF',
        tomatoRed: '#D8321C',
        star: '#FBC02D',
        blue: '#0F60FF',
        triton: '#2B8ABC',
        whiteBackground: '#F9FAFB',
        orangeCrush: '#EC7C26',
        mouseGrey: '#6A6A6A',
        borderColor: '#E9E7FD',
        snowFlake: '#F0F0F0',
        salt: '#EEEFF2',
        snow: '#F6F8FA',
        trout: '#4E5258',
        silentSea: '#F9FAFB',
        pigeon: '#ACACAC',
        nickel: '#939393',
        pearl: '#FAFAFA',
      },

      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
