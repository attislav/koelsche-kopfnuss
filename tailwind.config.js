/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4A44C",
          dark: "#8B6914",
          light: "#E8C878",
        },
        bg: {
          primary: "#0A0A0A",
          secondary: "#1A1A1A",
          card: "#141414",
          accent: "#1E1E1E",
        },
      },
    },
  },
  plugins: [],
};
