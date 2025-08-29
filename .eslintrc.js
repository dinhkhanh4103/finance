// module.exports = {
//   env: {
//     browser: true,
//     es2021: true,
//     node: true,
//   },
//   extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended'],
//   parser: '@typescript-eslint/parser',
//   parserOptions: {
//     ecmaVersion: 'latest',
//     sourceType: 'module',
//   },
//   plugins: ['@typescript-eslint'],
//   rules: {},
// }

module.exports = {
  root: true,
  extends: [
    '@react-native-community',
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/eslint-recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'import', 'unused-imports'],
  overrides: [
    {
      files: ['*.ts', '*.tsx', '*.js'],
      rules: {
        semi: 'off',
        'comma-dangle': 'off',
        'no-shadow': 'off',
        'no-undef': 'off',
        'import/no-cycle': 'warn',
        'import/first': 'error',
        'import/no-duplicates': 'error',
        'unused-imports/no-unused-imports': 'error',
        'arrow-body-style': ['error', 'as-needed'],
        '@typescript-eslint/no-shadow': ['error'],
        '@typescript-eslint/no-empty-interface': 'warn',
        'react-native/no-unused-styles': 'error',
        'react-native/no-inline-styles': 'warn',
        // 'eslint-plugin-react-native/no-color-literals': 'error',
        'prettier/prettier': 'off',
      },
    },
  ],
}
