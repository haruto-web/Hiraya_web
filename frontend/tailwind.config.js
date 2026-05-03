/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5EDD6",
        "cream-dark": "#EDE0C4",
        gold: "#B8922A",
        "gold-light": "#D4AF5A",
        "gold-pale": "#EDD98A",
        navy: "#1C2B5E",
        "navy-light": "#2D4070",
        "hiraya-brown": "#3D2B1F",
        "hiraya-brown-light": "#6B4C35",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Cormorant Garamond'", "serif"],
      },
    },
  },
  plugins: [],
};
