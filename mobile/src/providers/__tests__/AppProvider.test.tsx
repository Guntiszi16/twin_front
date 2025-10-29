// AppProvider.test.tsx
import React from 'react';
import { render, act, fireEvent } from '@testing-library/react-native';
import { AppContext, AppProvider, useAppContext } from '../AppProvider';
import { Keyboard, Platform, Alert, Text, Button } from 'react-native';
import { Provider as ReduxProvider } from 'react-redux';
import configureStore from 'redux-mock-store';
import {
  PERMISSIONS,
  requestMultiple,
  openSettings,
} from 'react-native-permissions';

// Mock redux store
const mockStore = configureStore([]);
const initialState = {
  app: { authToken: 'mockAuthToken' },
  notification: { list: [] }
};
const store = mockStore(initialState);

jest.mock('react-native-permissions', () => ({
  requestMultiple: jest.fn(),
  openSettings: jest.fn(),
  PERMISSIONS: {
    IOS: {},
    ANDROID: {},
  },
}));

jest.spyOn(Alert, 'alert');

// A simple test component to access context values
const TestComponent = () => {
  const {
    isKeyboardVisible,
    dismissKeyboard,
    requestPermissions,
    hasPermissions,
  } = useAppContext();

  return (
    <>
      <Text testID="keyboard-status">
        {isKeyboardVisible ? 'Keyboard Visible' : 'Keyboard Hidden'}
      </Text>
      <Text testID="permissions-status">
        {hasPermissions ? 'Permissions Granted' : 'Permissions Denied'}
      </Text>
      <Button
        testID="dismiss-keyboard-btn"
        onPress={dismissKeyboard}
        title="Dismiss Keyboard"
      />
      <Button
        testID="request-permissions-btn"
        onPress={requestPermissions}
        title="Request Permissions"
      />
    </>
  );
};

describe('AppProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should provide initial context values', () => {
    const { getByTestId } = render(
      <ReduxProvider store={store}>
        <AppProvider>
          <TestComponent />
        </AppProvider>
      </ReduxProvider>,
    );

    expect(getByTestId('keyboard-status').children[0]).toBe('Keyboard Hidden');
    expect(getByTestId('permissions-status').children[0]).toBe(
      'Permissions Denied',
    );
  });

  it('should request permissions and handle permissions flow', async () => {
    requestMultiple.mockResolvedValue({
      [PERMISSIONS.IOS.MICROPHONE]: 'granted',
      [PERMISSIONS.IOS.MEDIA_LIBRARY]: 'granted',
    });

    const { getByTestId } = render(
      <ReduxProvider store={store}>
        <AppProvider>
          <TestComponent />
        </AppProvider>
      </ReduxProvider>,
    );

    await act(async () => {
      fireEvent.press(getByTestId('request-permissions-btn'));
    });

    expect(requestMultiple).toHaveBeenCalledWith([
      PERMISSIONS.IOS.MICROPHONE,
      PERMISSIONS.IOS.MEDIA_LIBRARY,
      PERMISSIONS.IOS.PHOTO_LIBRARY,
      PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY,
    ]);
    expect(getByTestId('permissions-status').children[0]).toBe(
      'Permissions Granted',
    );
  });

  it('should handle permission denial and prompt for settings', async () => {
    requestMultiple.mockResolvedValue({
      [PERMISSIONS.IOS.MICROPHONE]: 'denied',
      [PERMISSIONS.IOS.MEDIA_LIBRARY]: 'blocked',
    });

    const { getByTestId } = render(
      <ReduxProvider store={store}>
        <AppProvider>
          <TestComponent />
        </AppProvider>
      </ReduxProvider>,
    );

    await act(async () => {
      fireEvent.press(getByTestId('request-permissions-btn'));
    });

    expect(Alert.alert).toHaveBeenCalledWith(
      'Permission Required',
      expect.any(String),
      expect.any(Array),
      { cancelable: false },
    );
  });

  it('should dismiss the keyboard when dismissKeyboard is called', async () => {
    const dismissSpy = jest.spyOn(Keyboard, 'dismiss');

    const { getByTestId } = render(
      <ReduxProvider store={store}>
        <AppProvider>
          <TestComponent />
        </AppProvider>
      </ReduxProvider>,
    );

    fireEvent.press(getByTestId('dismiss-keyboard-btn'));
    expect(dismissSpy).toHaveBeenCalled();
  });
});


// Test component to access AppContext
const TestContextComponent = () => {
  const {
    isKeyboardVisible,
    isChatBoxFocused,
    dismissKeyboard,
    authToken,
    hasPermissions,
    requestPermissions,
    stationaryIsOpen,
    setStationaryIsOpen,
  } = React.useContext(AppContext);

  return (
    <>
      <Text testID="keyboard-visible">
        {isKeyboardVisible ? 'Visible' : 'Not Visible'}
      </Text>
      <Text testID="chatbox-focused">
        {isChatBoxFocused ? 'Focused' : 'Not Focused'}
      </Text>
      <Text testID="auth-token">{authToken ? authToken : 'No Token'}</Text>
      <Text testID="has-permissions">
        {hasPermissions ? 'Permissions Granted' : 'Permissions Denied'}
      </Text>
      <Text testID="stationary-open">
        {stationaryIsOpen ? 'Open' : 'Closed'}
      </Text>
    </>
  );
};

describe('AppContext', () => {
  it('should provide default context values', () => {
    const { getByTestId } = render(
      <AppContext.Provider
        value={{
          isKeyboardVisible: false,
          isChatBoxFocused: false,
          dismissKeyboard: () => null,
          authToken: null,
          hasPermissions: false,
          requestPermissions: () => null,
          setIsChatBoxFocused: () => null,
          stationaryIsOpen: null,
          setStationaryIsOpen: () => null,
        }}>
        <TestContextComponent />
      </AppContext.Provider>,
    );

    expect(getByTestId('keyboard-visible').children[0]).toBe('Not Visible');
    expect(getByTestId('chatbox-focused').children[0]).toBe('Not Focused');
    expect(getByTestId('auth-token').children[0]).toBe('No Token');
    expect(getByTestId('has-permissions').children[0]).toBe(
      'Permissions Denied',
    );
    expect(getByTestId('stationary-open').children[0]).toBe('Closed');
  });

  it('should provide updated context values', () => {
    const mockDismissKeyboard = jest.fn();
    const mockRequestPermissions = jest.fn();
    const mockSetStationaryIsOpen = jest.fn();

    const { getByTestId } = render(
      <AppContext.Provider
        value={{
          isKeyboardVisible: true,
          isChatBoxFocused: true,
          dismissKeyboard: mockDismissKeyboard,
          authToken: 'mock-token',
          hasPermissions: true,
          requestPermissions: mockRequestPermissions,
          setIsChatBoxFocused: () => null,
          stationaryIsOpen: { id: 1 },
          setStationaryIsOpen: mockSetStationaryIsOpen,
        }}>
        <TestContextComponent />
      </AppContext.Provider>,
    );

    expect(getByTestId('keyboard-visible').children[0]).toBe('Visible');
    expect(getByTestId('chatbox-focused').children[0]).toBe('Focused');
    expect(getByTestId('auth-token').children[0]).toBe('mock-token');
    expect(getByTestId('has-permissions').children[0]).toBe(
      'Permissions Granted',
    );
    expect(getByTestId('stationary-open').children[0]).toBe('Open');
  });
});
