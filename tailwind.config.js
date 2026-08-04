/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./products/*.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        ink: "#182229",
        "warm-white": "#F7F6F2",
        steel: {
          50: "#F1F4F5",
          100: "#E4EAEC",
          200: "#CCD7DB",
          300: "#A9BAC0",
          400: "#7C969F",
          500: "#5E7A84",
          600: "#49626B",
          700: "#3B4F56",
          800: "#2E3E44",
          900: "#243238"
        }
      },
      fontFamily: {
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"]
      },
      letterSpacing: {
        architectural: "0.18em"
      }
    }
  },
  plugins: []
};
