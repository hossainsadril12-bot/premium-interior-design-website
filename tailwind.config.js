/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'luxury-black': '#1A1711',
        'soft-ivory': '#F8F5EF',
        'champagne-gold': '#D6B56D',
        'deep-gold': '#8A6A28',
        'charcoal': '#1A1A18',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero-desktop': '72px',
        'hero-tablet': '52px',
        'hero-mobile': '40px',
        'section-desktop': '48px',
        'section-tablet': '40px',
        'section-mobile': '32px',
        'sub-desktop': '24px',
        'sub-tablet': '22px',
        'sub-mobile': '20px',
        'body': '16px',
        'label': '12px',
      },
      lineHeight: {
        'heading': '0.95',
        'tight': '1.1',
        'body': '1.6',
        'relaxed': '1.8',
      },
      spacing: {
        'container-max': '1200px',
        'mobile-padding': '20px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out',
        'soft-reveal': 'softReveal 0.8s ease-out',
        'scale-reveal': 'scaleReveal 1s ease-out',
      },
      keyframes: {
        fadeUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        softReveal: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        scaleReveal: {
          '0%': {
            opacity: '0',
            transform: 'scale(0.95)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
      },
    },
  },
  plugins: [],
};
