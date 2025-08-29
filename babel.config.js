// module.exports = {
//   presets: ['module:metro-react-native-babel-preset'],
//   plugins: ['react-native-reanimated/plugin'],
// };

module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  // plugins: ['react-native-reanimated/plugin'],
  plugins: [
    [
      'module-resolver',
      {
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.es', '.es6', '.mjs', '.jpg', '.png'],
        root: ['./'],
        alias: {
          app: './app',
          assets: './assets',
          '@smileTech': './smileTech',
          // '@tuanOs': './tuanOs',
        },
      },
    ],
    // 'transform-remove-console',
    'react-native-reanimated/plugin',
  ],
}
