/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'terra-soil':     '#5D4037',
        'terra-green':    '#4CAF50',
        'terra-moss':     '#81C784',
        'terra-sand':     '#D7CCC8',
        'terra-cream':    '#EFEBE9',
        'terra-shadow':   '#3E2723',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body:    ['"Merriweather"', 'serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.07'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}