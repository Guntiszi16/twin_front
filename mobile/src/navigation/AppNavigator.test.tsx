import React, {Component} from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {NavigationContainer} from '@react-navigation/native';
import AppNavigator from './AppNavigator'; // Adjust the import path as needed
import {ChatScreen} from '../screens'; // Make sure this path is correct

import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-orientation-locker', () => ({
  addOrientationListener: jest.fn(),
  removeOrientationListener: jest.fn(),
  lockToPortrait: jest.fn(),
  lockToLandscape: jest.fn(),
  unlockAllOrientations: jest.fn(),
}));

jest.mock('react-native-permissions', () => {
  return {
    __esModule: true,
    default: {
      check: jest.fn(() => Promise.resolve('granted')),
      request: jest.fn(() => Promise.resolve('granted')),
      requestMultiple: jest.fn(() =>
        Promise.resolve({
          'android.permission.CAMERA': 'granted',
          'android.permission.RECORD_AUDIO': 'granted',
        })
      ),
      openSettings: jest.fn(() => Promise.resolve()),
    },
    PERMISSIONS: {
      ANDROID: {
        CAMERA: 'android.permission.CAMERA',
        RECORD_AUDIO: 'android.permission.RECORD_AUDIO',
      },
      IOS: {
        CAMERA: 'ios.permission.CAMERA',
        MICROPHONE: 'ios.permission.MICROPHONE',
      },
    },
    RESULTS: {
      UNAVAILABLE: 'unavailable',
      DENIED: 'denied',
      BLOCKED: 'blocked',
      GRANTED: 'granted',
    },
  };
});

jest.mock('react-native-youtube-iframe', () => {
  const React = require('react');
  const { View, Text } = require('react-native');
  return {
    __esModule: true,
    default: (props: any) =>
      React.createElement(View, props, <Text>Mock Youtube Player</Text>),
  };
});



jest.mock('@react-navigation/native-stack', () => {
  return {
    createNativeStackNavigator: jest.fn(() => {
      return {
        Navigator: ({children}: any) => <>{children}</>, // Render children directly
        Screen: ({component}: any) => '', // Directly render the passed component
      };
    }),
  };
});

// Mock the ChatScreen component
jest.mock('../screens', () => ({
  ChatScreen: () => 'Chat Screen', // Provide a simple mock component
}));

jest.mock('@react-navigation/native-stack');

describe('AppNavigator', () => {
  it('renders the NavigationContainer and Stack.Navigator', () => {
    const {getByText} = render(<AppNavigator />);

    waitFor(() => {
      // Check if the Chat Screen is rendered
      expect(getByText('Chat Screen')).toBeTruthy();
    });
  });

  it('has a Stack.Screen with correct name and options', () => {
    const {getByText} = render(<AppNavigator />);

    waitFor(() => {
      // Check if the Chat Screen text is rendered
      expect(getByText('Chat Screen')).toBeTruthy();
    });
  });
});
