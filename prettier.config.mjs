export default {
  printWidth: 120,
  plugins: [
    "prettier-plugin-astro",
    "prettier-plugin-tailwindcss" // needs to be last
  ],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
        singleQuote: true,
      },
    }
  ]
}
