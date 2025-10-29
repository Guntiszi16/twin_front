const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withSentryConfig } = require("@sentry/react-native/metro");
const { wrapWithAudioAPIMetroConfig } = require('react-native-audio-api/metro-config');

const defaultConfig = getDefaultConfig(__dirname);
const { assetExts, sourceExts } = defaultConfig.resolver;

const customConfig = {
  transformer: {
    babelTransformerPath: require.resolve("react-native-svg-transformer"),
  },
  resolver: {
    assetExts: assetExts.filter((ext) => ext !== "svg"),
    sourceExts: [...sourceExts, "svg"],
  },
};

// Merge your config with default one
const mergedConfig = mergeConfig(defaultConfig, customConfig);

// Apply Sentry and then wrap with Audio API
module.exports = wrapWithAudioAPIMetroConfig(withSentryConfig(mergedConfig));
