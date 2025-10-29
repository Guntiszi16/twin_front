import React from 'react';
import { LogBox } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { CombinedContextProvider } from './src/providers';
import * as Sentry from '@sentry/react-native';
import Config from "react-native-config";
import { SafeAreaProvider } from 'react-native-safe-area-context';

Sentry.init({
  dsn: Config.SENTRY_DSN_URL,

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // enableSpotlight: __DEV__,
});

LogBox.ignoreLogs(['new NativeEventEmitter']);
LogBox.ignoreAllLogs();

function App() {
  return (<SafeAreaProvider>
    <CombinedContextProvider>
      <AppNavigator />
    </CombinedContextProvider>
    </SafeAreaProvider>
  );
}

export default Sentry.wrap(App);
