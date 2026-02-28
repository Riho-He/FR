module.exports = {
  root: true,
  env: {
    es2022: true,
    node: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
  ignorePatterns: ['node_modules/', 'dist/', 'coverage/', 'pnpm-lock.yaml'],
  overrides: [
    {
      files: ['apps/uxp/plugin/**/*.js', 'apps/uxp/src/**/*.ts'],
      env: {
        browser: true,
      },
    },
    {
      files: ['apps/cep/client/**/*.js'],
      env: {
        browser: true,
      },
      globals: {
        CSInterface: 'readonly',
        __adobe_cep__: 'readonly',
      },
    },
    {
      files: ['apps/cep/host/**/*.jsx'],
      env: {
        browser: true,
      },
      globals: {
        $: 'readonly',
        alert: 'readonly',
      },
    },
    {
      files: ['**/*.cjs'],
      parserOptions: {
        sourceType: 'script',
      },
    },
  ],
};
