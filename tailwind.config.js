/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      Container: {
        center: true,
        padding: '15px',
      },
      colors: {
        accent: "#FFBF9C",
        blackish: "#1b1b1b",
      }
    },
  },
  plugins: [],
}
