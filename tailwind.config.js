/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: 'rgba(var(--color-brand-primary-rgb), <alpha-value>)',
          hover: 'rgba(var(--color-brand-hover-rgb), <alpha-value>)',
          soft: 'rgba(var(--color-brand-soft-rgb), <alpha-value>)',
          deep: 'rgba(var(--color-brand-deep-rgb), <alpha-value>)',
          on: 'rgba(var(--color-on-brand-rgb), <alpha-value>)',
        },
        canvas: 'rgba(var(--bg-base-rgb), <alpha-value>)',
        surface: {
          DEFAULT: 'rgba(var(--bg-surface-rgb), <alpha-value>)',
          elevated: 'rgba(var(--bg-elevated-rgb), <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgba(var(--text-primary-rgb), <alpha-value>)',
          muted: 'rgba(var(--text-muted-rgb), <alpha-value>)',
        },
        status: {
          success: 'rgba(var(--color-success-rgb), <alpha-value>)',
          warning: 'rgba(var(--color-warning-rgb), <alpha-value>)',
          error: 'rgba(var(--color-error-rgb), <alpha-value>)',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
