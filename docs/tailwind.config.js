module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        "8xl": "88rem",
      },
      fontFamily: {
        display: [
          "var(--font-lexend)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "Noto Sans",
          "sans-serif",
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol",
          "Noto Color Emoji",
        ],
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("tailwind-hamburgers")],
  safelist: [
    'tham-e-slider',
    'tham-e-squeeze',
    'tham-e-spin',
    'tham-e-arrow',
    'tham-e-arrow-alt',
    'tham-e-cross',
    'tham-e-stagger',
    'tham-e-scissors',
    'tham-e-turn'
  ],
};
