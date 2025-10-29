/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    fontFamily: {
      calibri: ["Calibri", "Candara"],
    },
    extend: {
      spacing: {
        "HORIZONTAL_MARGIN": "25%", // 'HORIZONTAL_MARGIN' is a custom key for the width of a chat area on the Web
      },
    },
  },
  plugins: [],
};
