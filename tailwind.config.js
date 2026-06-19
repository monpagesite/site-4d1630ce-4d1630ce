/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C65D3B',
        secondary: '#7A9B76',
        accent: '#D97847',
        background: '#FAF7F2',
        surface: '#F0EBE3',
        text: '#2D2520',
        'text-muted': '#6B5D57',
        border: '#E5DED5',
        success: '#7A9B76',
      },
      fontFamily: {
        heading: ['Nunito', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(45, 37, 32, 0.08)',
      },
    },
  },
  plugins: [],
}
