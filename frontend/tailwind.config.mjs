/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        airbnb: {
          coral: '#ff385c',
          'coral-dark': '#e31c5f',
          'coral-light': '#ff5a5f',
        }
      }
    },
  },
  plugins: [],
}
