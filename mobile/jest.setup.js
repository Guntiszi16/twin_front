import 'react-native-gesture-handler/jestSetup';
import {jest} from '@jest/globals';
import '@testing-library/jest-native/extend-expect';

global.setImmediate =
  global.setImmediate || ((fn, ...args) => setTimeout(fn, 0, ...args));

global.clearImmediate =
  global.clearImmediate || (immediate => clearTimeout(immediate));

jest.mock('@react-navigation/native-stack', () => {
  return {
    createNativeStackNavigator: jest.fn(() => {
      return {
        Navigator: ({children}) => <>{children}</>, // Render children directly
        Screen: ({component: Component}) => <Component />, // Directly render the passed component
      };
    }),
  };
});

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve(null)),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve(null)),
  clear: jest.fn(() => Promise.resolve(null)),
  getAllKeys: jest.fn(() => Promise.resolve([])),
}));

jest.mock('@react-native-firebase/app', () => ({
  getApp: jest.fn(() => ({
    name: '[DEFAULT]',
    options: {},
  })),
  initializeApp: jest.fn(),
  apps: jest.fn(() => []),
}));

// Mock @react-native-firebase/messaging
jest.mock('@react-native-firebase/messaging', () => {
  return {
    getMessaging: jest.fn(() => ({
      onMessage: jest.fn(callback => callback({data: 'mocked-message'})),
      setBackgroundMessageHandler: jest.fn(callback =>
        callback({data: 'mocked-message'}),
      ),
      onNotificationOpenedApp: jest.fn(callback =>
        callback({data: 'mocked-notification'}),
      ),
      getInitialNotification: jest.fn(() =>
        Promise.resolve({data: 'mocked-initial-notification'}),
      ),
      onTokenRefresh: jest.fn(callback => {
        callback('new-mocked-token');
        return {remove: jest.fn()};
      }),
    })),
    requestPermission: jest.fn(() => Promise.resolve(1)),
    getToken: jest.fn(() => Promise.resolve('mocked-token')),
    AuthorizationStatus: {
      AUTHORIZED: 1,
      PROVISIONAL: 2,
    },
  };
});

jest.mock('react-native-device-info', () => {
  return {
    getUniqueId: jest.fn(() => 'unique-id-mock'),
    getManufacturer: jest.fn(() => Promise.resolve('Mocked Manufacturer')),
    getModel: jest.fn(() => 'Mocked Model'),
    getSystemName: jest.fn(() => 'Mocked System'),
    getSystemVersion: jest.fn(() => '1.0.0'),
    hasNotch: jest.fn(() => false),
    // Mock any other functions from react-native-device-info that you are using
  };
});

jest.mock('react-native-fs', () => ({
  writeFile: jest.fn(() => Promise.resolve(true)),
  readFile: jest.fn(() => Promise.resolve('mocked file content')),
  exists: jest.fn(() => Promise.resolve(true)),
  unlink: jest.fn(() => Promise.resolve()),
  mkdir: jest.fn(() => Promise.resolve()),
  // Add other methods you use from react-native-fs
}));

jest.mock('react-native-sound', () => {
  const Sound = jest.fn();
  Sound.setCategory = jest.fn();
  Sound.prototype.play = jest.fn();
  Sound.prototype.stop = jest.fn();
  Sound.prototype.release = jest.fn();
  Sound.prototype.isLoaded = jest.fn(() => true);

  return Sound;
});

jest.mock('@notifee/react-native', () => ({
  AndroidImportance: {
    HIGH: 'high',
    DEFAULT: 'default',
  },
  AuthorizationStatus: {
    AUTHORIZED: 'authorized',
    DENIED: 'denied',
  },
  requestPermission: jest.fn().mockResolvedValue({
    authorizationStatus: 'authorized',
  }),
  getNotificationSettings: jest.fn().mockResolvedValue({
    authorizationStatus: 'authorized',    
  }),  
  createChannel: jest.fn().mockResolvedValue('mock-channel-id'),
  isChannelCreated: jest.fn().mockResolvedValue(false),
  displayNotification: jest.fn().mockResolvedValue(),
  onBackgroundEvent: jest.fn(),
}));

// Mock Platform
jest.mock('react-native/Libraries/Utilities/Platform', () => {
  const Platform = {
    OS: 'ios',
    Version: '15.0',
    isTesting: true,
    select: jest.fn(dict => dict.ios),
  };
  return Platform;
});

// Mock BackHandler
jest.mock('react-native/Libraries/Utilities/BackHandler', () => ({
  addEventListener: jest.fn(() => ({ remove: jest.fn() })),
  removeEventListener: jest.fn(),
}));


//Mock React-native Audio Api
jest.mock('react-native-audio-api', () => ({
  AudioContext: jest.fn().mockImplementation(() => ({
    createGain: jest.fn(() => ({
      connect: jest.fn(),
      gain: { value: 1 },
    })),
    createBufferQueueSource: jest.fn(() => ({
      connect: jest.fn(),
      start: jest.fn(),
      enqueueBuffer: jest.fn(),
      stop: jest.fn(),
    })),
    createBuffer: jest.fn(() => ({
      copyToChannel: jest.fn(),
    })),
    close: jest.fn(),
    destination: {},
    currentTime: 0,
  })),
  AudioBufferQueueSourceNode: jest.fn(),
}));

// Mock react-native-permissions to avoid requiring native TurboModules in tests
jest.mock('react-native-permissions', () => {
  return {
    openSettings: jest.fn().mockResolvedValue(true),
    PERMISSIONS: {
      IOS: {
        MICROPHONE: 'ios.permission.MICROPHONE',
        CAMERA: 'ios.permission.CAMERA',
        NOTIFICATIONS: 'ios.permission.NOTIFICATIONS',
      },
      ANDROID: {
        RECORD_AUDIO: 'android.permission.RECORD_AUDIO',
        CAMERA: 'android.permission.CAMERA',
        POST_NOTIFICATIONS: 'android.permission.POST_NOTIFICATIONS',
      },
    },
    RESULTS: {
      UNAVAILABLE: 'unavailable',
      DENIED: 'denied',
      LIMITED: 'limited',
      GRANTED: 'granted',
      BLOCKED: 'blocked',
    },
    requestMultiple: jest.fn().mockResolvedValue({}),
    checkMultiple: jest.fn().mockResolvedValue({}),
    request: jest.fn().mockResolvedValue('granted'),
    check: jest.fn().mockResolvedValue('granted'),
  };
});
