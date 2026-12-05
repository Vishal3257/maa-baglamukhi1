/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vedicMaroon: {
          DEFAULT: '#5A060B',
          dark: '#380205',
          light: '#7A1C21',
        },
        vedicGold: {
          DEFAULT: '#D4AF37',
          light: '#FCE762',
          dark: '#AA820A',
        },
        vedicCream: '#FFF9E6',
      },
    },
  },
  plugins: [],
};