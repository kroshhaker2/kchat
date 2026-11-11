import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import solid from 'eslint-plugin-solid';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.output/**',
      '**/coverage/**',
    ],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['apps/web/**/*.{js,jsx,ts,tsx}'],
    plugins: {
      solid,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      'solid/reactivity': 'warn',
    },
  },

  {
    files: ['apps/api/**/*.{js,ts}'],
    languageOptions: {
      globals: globals.node,
    },
  },

  eslintConfigPrettier,
);