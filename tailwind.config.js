// tailwind.config.js
import defaultTheme from 'tailwindcss/defaultTheme';

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx,cjs,mjs}", // Ensure .vue is included
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['"Montserrat"', ...defaultTheme.fontFamily.sans], //
      },
    },
  },
  plugins: [],
}
