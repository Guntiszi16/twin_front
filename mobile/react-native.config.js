module.exports = {
  assets: ['node_modules/@ant-design/icons-react-native/fonts',
  ],
    dependencies: {
        ...(process.env.NO_FLIPPER
        ? { 'react-native-flipper': { platforms: { ios: null } } }
        : {}),
        'react-native-vector-icons': {
          platforms: {
            ios: null,
            android:null
          },
        }
    } 
};
 
