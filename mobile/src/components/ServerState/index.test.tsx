import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {DeviceEventEmitter, Animated} from 'react-native';
import {ServerState} from '.';
import {ThemeContext} from '../../providers/ThemeProvider';
import {useSocketContext} from '../../providers';
import {TwinAppEvent} from '@twin-shared';

// Mock useSocketContext
jest.mock('../../providers', () => ({
  useSocketContext: jest.fn(),
}));

jest.mock(
  '@twin-shared/lib/assets/arrowRotate.svg',
  () => 'MockedArrowRotateIcon',
);

describe('ServerState', () => {
  let reconnectMock: jest.Mock;

  beforeEach(() => {
    reconnectMock = jest.fn();

    (useSocketContext as jest.Mock).mockReturnValue({
      isOnline: false,
      reconnect: reconnectMock,
    });

    jest.spyOn(Animated, 'timing').mockReturnValue({
      start: jest.fn(),
    } as any);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should render correctly when offline and reconnecting', () => {
    const {getByText} = render(
      <ThemeContext.Provider
        value={{
          theme: {
            colors: {textPrimary: '#000', surface: '#fff', primary: '#000'},
          },
        }}>
        <ServerState />
      </ThemeContext.Provider>,
    );

    // Verify if the reconnecting message is shown
    expect(getByText('Disconnect server...')).toBeTruthy();
  });

  test('should show connection lost message on connection error event', async () => {
    const {getByText} = render(
      <ThemeContext.Provider
        value={{
          theme: {
            colors: {textPrimary: '#000', surface: '#fff', primary: '#000'},
          },
        }}>
        <ServerState />
      </ThemeContext.Provider>,
    );

    // Emit connection error event
    DeviceEventEmitter.emit(TwinAppEvent.onConnectionError);

    // Wait for the error state to update
    await waitFor(() => {
      expect(getByText('Connection was lost...')).toBeTruthy();
    });
  });

  test('should show reconnecting message on reconnecting event', async () => {
    const {getByText} = render(
      <ThemeContext.Provider
        value={{
          theme: {
            colors: {textPrimary: '#000', surface: '#fff', primary: '#000'},
          },
        }}>
        <ServerState />
      </ThemeContext.Provider>,
    );

    // Emit reconnecting event
    DeviceEventEmitter.emit(TwinAppEvent.onReconnecting);

    // Wait for the reconnecting state to update
    await waitFor(() => {
      expect(getByText('Connecting to server...')).toBeTruthy();
    });
  });

  test('should trigger reconnect on button press', async () => {
    const {getByRole} = render(
      <ThemeContext.Provider
        value={{
          theme: {
            colors: {textPrimary: '#000', surface: '#fff', primary: '#000'},
          },
        }}>
        <ServerState />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Find the reconnect button and trigger a press
      fireEvent.press(getByRole('button'));

      // Check if the reconnect function was called
      expect(reconnectMock).toHaveBeenCalled();
    });
  });

  test('should trigger spin animation when reconnecting', async () => {
    const {rerender} = render(
      <ThemeContext.Provider
        value={{
          theme: {
            colors: {textPrimary: '#000', surface: '#fff', primary: '#000'},
          },
        }}>
        <ServerState />
      </ThemeContext.Provider>,
    );

    // Emit reconnecting event
    DeviceEventEmitter.emit(TwinAppEvent.onReconnecting);

    // Rerender to simulate state update
    rerender(
      <ThemeContext.Provider
        value={{
          theme: {
            colors: {textPrimary: '#000', surface: '#fff', primary: '#000'},
          },
        }}>
        <ServerState />
      </ThemeContext.Provider>,
    );

    // Ensure the spin animation is called
    expect(Animated.timing).toHaveBeenCalled();
  });
});
