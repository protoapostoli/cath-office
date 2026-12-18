/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{astro,html,js,md,mdx,ts}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#18233D", soft: "#34405C", muted: "#56617A" },
        vigil: { DEFAULT: "#EEF2FB", deep: "#DCE4F5" },
        brand: { DEFAULT: "#4338CA", bright: "#4F46E5", dark: "#3730A3" },
        candle: { DEFAULT: "#B07A1E", soft: "#F6EBD3" },
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        display: ['"Plus Jakarta Sans"', "Inter", ...defaultTheme.fontFamily.sans],
      },
      maxWidth: { page: "72rem", prose: "40rem" },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")],
};
