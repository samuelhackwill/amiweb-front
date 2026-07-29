export default {
  extends: ['stylelint-config-standard-scss'],

  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],

  rules: {
    'scss/comment-no-empty': undefined,
    'scss/dollar-variable-pattern': /^_?[a-z][\dA-Za-z-]*$/,
    'custom-property-pattern': /^\w+(?:-\w[\w-]*)?(?:--\w+(?:-\w[\w-]*)?)?$/,
    'selector-class-pattern':
      /^[a-z][\da-z]*(?:-[\da-z]+)*(?:__[a-z][\da-z]*(?:-[\da-z]+)*)?(?:--[\da-z]+(?:-[\da-z]+)*)?$/,

    // Tailwind v4 CSS-first config at-rules (@theme, @utility, @source, @plugin, @custom-variant...)
    'at-rule-no-unknown': undefined,
    'scss/at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['apply', 'theme', 'utility', 'source', 'plugin', 'variant', 'custom-variant', 'import'],
      },
    ],
  },
};
