/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        // Brand design tokens
        colors: {
          spark: { DEFAULT: '#FFC502', soft: '#FFF1BF' },
          ink: '#0E1116',
          paper: '#F3F3F4',
          cloud: '#F6F6F7',
          line: '#E6E7EA',
          slate: { DEFAULT: '#565C68' },
          mist: '#B8BDC7',
          amber: { text: '#7A5C00' },
        },
        fontFamily: {
          sans: ['Inter Variable', 'system-ui', 'sans-serif'],
          display: ['Poppins', 'Poppins Fallback', 'Inter Variable', 'system-ui', 'sans-serif'],
        },
        borderRadius: {
          card: '18px',
          tile: '34px',
          panel: '48px',
        },
        boxShadow: {
          soft: '0 1px 2px rgba(14,17,22,0.03), 0 12px 32px rgba(14,17,22,0.04)',
          float: '0 24px 60px rgba(14,17,22,0.18)',
        },
        maxWidth: {
          prose: '65ch',
        },
      },
    },
    plugins: [],
  }
