const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  projectRoot: __dirname,
  watchFolders: [],
};

const defaultConfig = getDefaultConfig(__dirname);
defaultConfig.resolver.extraNodeModules = new Proxy({}, {
  get: (target, name) => path.join(__dirname, `node_modules/${name}`),
});

module.exports = mergeConfig(defaultConfig, config);
