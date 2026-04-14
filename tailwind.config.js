/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors:{
        myblack : "#1d293d"
      },
      fontFamily: {

        page: ["Roboto", "ui-sans-serif"],

        skycast: ["Oswald", "ui-sans-serif"],

        condensed: ["Roboto Condensed", "ui-sans-serif"],

        inter: ["Inter", "ui-sans-serif"],
      },
    },
  },
  plugins: [],
};
