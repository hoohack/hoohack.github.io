module.exports = {
  content: [
    "./*.njk",
    "./_includes/**/*.njk",
    "./styles/**/*.css"
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography')
  ],
}
