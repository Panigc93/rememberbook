module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          reanimated: false, // Deshabilitar reanimated por conflicto con worklets
        },
      ],
    ],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@': './src',
            '@data': './src/data',
            '@domain': './src/domain',
            '@presentation': './src/presentation',
            '@infrastructure': './src/infrastructure',
            '@store': './src/store',
          },
        },
      ],
      // 'react-native-reanimated/plugin', // Comentado temporalmente por conflicto con worklets
    ],
  };
};
