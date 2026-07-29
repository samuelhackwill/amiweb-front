export default {
  printWidth: 120,
  singleQuote: true,
  plugins: ['prettier-plugin-tailwindcss'],
  overrides: [
    {
      files: ['*.scss', '*.css'],
      options: {
        singleQuote: false,
      },
    },
  ],
};
