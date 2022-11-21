require('eslint-plugin-simple-import-sort');

// const eslintImporter = (type) => (config) => {
//   require.resolve(`eslint-${type}-${config}`);
//   return config;
// };

module.exports = {
  extends: ['airbnb', 'prettier'], // .map(eslintImporter('config')),
  plugins: ['react', 'prettier', 'simple-import-sort'], // .map(eslintImporter('plugin')),
  rules: {},
};
