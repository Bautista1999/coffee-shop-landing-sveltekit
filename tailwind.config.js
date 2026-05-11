/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        coffee: '#6F4E37',
        cream: '#FFF8E7',
        gold: '#D4A574',
        'dark-coffee': '#2C1810',
        'light-cream': '#FAF6F2'
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
}