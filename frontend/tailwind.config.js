/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",   // Tailwind will scan all React files
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",   // Custom primary blue
        secondary: "#16a34a", // Custom secondary green
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};
