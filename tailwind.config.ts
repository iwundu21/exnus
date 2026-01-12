import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Inter', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        
        /* Custom Colors */
        'page-background': 'hsl(var(--page-background))',
        'card-background': 'hsl(var(--card-background))',
        'white': 'hsl(var(--white-text))',
        'primary-paragraph-text': 'hsl(var(--primary-paragraph-text))',
        'muted-secondary-text': 'hsl(var(--muted-secondary-text))',
        'teal-accent': 'hsl(var(--teal-accent))',
        'cyan-accent': 'hsl(var(--cyan-accent))',
        'purple-accent': 'hsl(var(--purple-accent))',
        'lavender-accent': 'hsl(var(--lavender-accent))',
        'logo-gold': 'hsl(var(--logo-gold))',
        'button-background': 'hsl(var(--button-background))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      backgroundImage: {
        'grid-pattern': `radial-gradient(circle at center, hsl(var(--card-background)), transparent),
           repeating-linear-gradient(0deg, transparent, transparent 24px, hsl(var(--purple-accent) / 0.05) 25px, hsl(var(--purple-accent) / 0.05) 25px),
           repeating-linear-gradient(90deg, transparent, transparent 24px, hsl(var(--purple-accent) / 0.05) 25px, hsl(var(--purple-accent) / 0.05) 25px)`
      }
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
