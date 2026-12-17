import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,cjs}'],
    plugins: {
      js,
      '@stylistic': stylistic,
    },
    extends: ['js/recommended'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      // --- ЗАПРЕТ УСТАРЕВШИХ И ОПАСНЫХ КОНСТРУКЦИЙ ---
      'no-var': 'error',
      'no-object-constructor': 'error',
      'no-array-constructor': 'error',
      'no-new-wrappers': 'error',
      'no-new-func': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-script-url': 'error',
      'no-caller': 'error',
      'no-proto': 'error',
      'no-iterator': 'error',
      'no-extend-native': 'error',
      'no-void': 'error',
      'no-sequences': 'error',
      'no-labels': 'error',
      'no-restricted-globals': [
        'error',
        {
          name: 'isNaN',
          message: 'Используй Number.isNaN() вместо глобального isNaN().',
        },
        {
          name: 'isFinite',
          message: 'Используй Number.isFinite() вместо глобального isFinite().',
        },
      ],

      // --- ЛОГИКА, СОВРЕМЕННЫЙ JS (ES6+) И ЗАЩИТА ОТ БАГОВ ---
      'array-callback-return': 'error',
      'no-duplicate-imports': 'error',
      'no-self-compare': 'error',
      'prefer-const': 'error',
      'prefer-template': 'error',
      'prefer-arrow-callback': 'error',
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',
      'prefer-exponentiation-operator': 'error',
      'prefer-object-spread': 'error',
      'object-shorthand': ['error', 'always'],
      'arrow-body-style': ['error', 'as-needed'],
      'default-param-last': 'error',
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'all'],
      'no-else-return': ['error', { allowElseIf: false }],
      'no-param-reassign': 'error',
      'no-nested-ternary': 'error',
      'no-unneeded-ternary': 'error',
      'yoda': ['error', 'never'],
      'no-unused-vars': 'warn',
      'no-console': 'off',
      'no-alert': 'warn',

      // --- СТИЛИСТИКА, ОТСТУПЫ И КАВЫЧКИ ---
      '@stylistic/indent': ['error', 2],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/comma-spacing': ['error', { before: false, after: true }],
      '@stylistic/key-spacing': ['error', { beforeColon: false, afterColon: true }],
      '@stylistic/keyword-spacing': ['error', { before: true, after: true }],
      '@stylistic/space-before-blocks': ['error', 'always'],
      '@stylistic/space-infix-ops': 'error',
      '@stylistic/space-before-function-paren': ['error', {
        anonymous: 'always',
        named: 'never',
        asyncArrow: 'always',
      }],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/array-bracket-spacing': ['error', 'never'],
      '@stylistic/arrow-spacing': ['error', { before: true, after: true }],
      '@stylistic/brace-style': ['error', '1tbs'],
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
      '@stylistic/eol-last': ['error', 'always'],
      '@stylistic/no-extra-parens': ['error', 'all', { nestedBinaryExpressions: false }],
      '@stylistic/space-unary-ops': ['error', { words: true, nonwords: false }],
    },
  },
  {
    files: ['**/*.mjs'],
    languageOptions: {
      sourceType: 'module',
    },
  },
]);