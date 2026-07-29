import js from '@eslint/js';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unicorn from 'eslint-plugin-unicorn';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

export default [
  {
    ignores: [
      '.nuxt/**',
      '.output/**',
      '.data/**',
      '.nitro/**',
      '.cache/**',
      'dist/**',
      'node_modules/**',
      'app/types/generated/**',
    ],
  },

  // Node globals for config files
  {
    files: ['**/.*rc.*', '**/*.config.*', '**/*.config.mjs', '**/*.config.cjs'],
    languageOptions: {
      globals: globals.node,
    },
  },

  // Browser globals for app code (Nuxt runs client + server, but composables/components
  // routinely reference window/document/navigator etc.)
  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },

  // Base JS rules
  js.configs.recommended,

  // TypeScript (flat, safe)
  ...tseslint.configs.recommended,

  // Code quality
  unicorn.configs.recommended,

  // Vue
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        sourceType: 'module',
      },
    },
  },

  // Project rules
  {
    plugins: {
      'simple-import-sort': simpleImportSort,
    },

    rules: {
      // Style
      curly: 'error',
      'prefer-template': 'error',

      // TypeScript
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Unicorn (curated)
      'unicorn/no-array-for-each': 'off',
      'unicorn/no-array-reduce': 'off',
      'unicorn/filename-case': 'off',
      'unicorn/prevent-abbreviations': [
        'error',
        {
          checkFilenames: false,
          ignore: [/^args$/, /.*[Pp]rops/, /.*[Aa]ttrs/, /^acc$/, /^e$/, /.*Ref/],
        },
      ],

      // Vue (curated: explicit imports required, no auto-import magic)
      'vue/multi-word-component-names': 'off',

      // Imports (order only)
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },
  },
];
