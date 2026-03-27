/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          espresso: '#2B1E1A',
          cream: '#F5EFE8',
          taupe: '#C8B6A6',
          gold: '#C89B3C',
          ink: '#1A1A1A',
          line: '#E7DED4',
          white: '#FFFFFF',
        },
        hero: {
          bg: '#F5EFE8',
          text: '#2B1E1A',
          faded: 'rgba(245, 239, 232, 0.7)',
          dark: '#EDE3D8',
          light: '#FCF8F4',
        },
        brew: {
          bg: '#F8F3ED',
          dark: '#2B1E1A',
          muted: '#7A6A5E',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif'
        ],
        heading: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(17, 17, 17, 0.06)',
        card: '0 16px 40px rgba(17, 17, 17, 0.08)',
        hover: '0 18px 45px rgba(17, 17, 17, 0.12)',
      },
      transitionProperty: {
        height: 'height',
        spacing: 'margin, padding',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}