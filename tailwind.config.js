/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./about.html",
    "./services.html",
    "./calculator.html",
    "./gallery.html",
    "./faq.html",
    "./delivery.html",
    "./contact.html",
    "./assets/js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef2f2",
          100: "#fee2e2",
          500: "#E41E3F",
          600: "#c41e3a",
          700: "#a31d35",
          900: "#5a0f1a",
        },
        accent: {
          50: "#f8fafc",
          100: "#f1f5f9",
          600: "#475569",
          900: "#0f172a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Poppins", "system-ui", "sans-serif"],
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
    },
  },
  plugins: [],
};
