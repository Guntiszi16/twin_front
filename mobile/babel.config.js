module.exports = {
  presets: ['module:@react-native/babel-preset', '@babel/preset-react'],
  plugins: [
    ["import", { libraryName: "@ant-design/react-native" }],
    'react-native-reanimated/plugin'  // Add this line for Reanimated
  ]
};