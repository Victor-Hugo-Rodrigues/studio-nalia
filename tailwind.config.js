/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],

  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      colors: {
        primary: "#C9A87C",
        secondary: "#2C2C2C",
        background: "#FAF7F2",
        accent: "#E8D5C4",
        foreground: "#1A1A1A",
        muted: "#6B6B6B",
        border: "#EDE6DC",
      },
    },
  },

  plugins: [],
};