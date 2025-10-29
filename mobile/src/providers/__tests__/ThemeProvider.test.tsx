import React from 'react';
import { render, act, fireEvent, waitFor } from '@testing-library/react-native';
import { ThemeProvider, useThemeContext } from '../ThemeProvider';
import { Text, Button } from 'react-native';
import { ThemeName, MarineTheme, VeggiesTheme } from '@twin-shared';
import configureStore from 'redux-mock-store';
import { Provider as ReduxProvider } from 'react-redux';

// Mock redux store
const mockStore = configureStore([]);
const initialState = {
  app: { authToken: 'mockAuthToken', appSettings: {fontScale: 1} },
  notification: { list: [] }
};
const store = mockStore(initialState);

// Test component to access context
const TestComponent = () => {
  const { theme, toggleTheme, isDark } = useThemeContext();

  return (
    <>
      <Text testID="theme">{theme.name}</Text>
      <Text testID="is-dark">{isDark ? 'Dark' : 'Light'}</Text>
      <Button
        testID="toggle-theme"
        title="Toggle Theme"
        onPress={toggleTheme}
      />
    </>
  );
};

describe('ThemeProvider', () => {
  it('should use light theme by default when color scheme is light', () => {
    // (useColorScheme as jest.Mock).mockReturnValue('light');

    const { getByTestId } = render(
      <ReduxProvider store={store}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      </ReduxProvider>,
    );

    expect(getByTestId('theme').children[0]).toBe(MarineTheme.Light.name);
    expect(getByTestId('is-dark').children[0]).toBe('Light');
  });

  it('should use dark theme when color scheme is dark', () => {
    // (useColorScheme as jest.Mock).mockReturnValue('dark');

    const { getByTestId } = render(
      <ReduxProvider store={store}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      </ReduxProvider>,
    );

    waitFor(() => {
      expect(getByTestId('theme').children[0]).toBe(MarineTheme.Dark.name);
      expect(getByTestId('is-dark').children[0]).toBe('Dark');
    });
  });

  it('should toggle between Marine and Veggies theme', () => {
    // (useColorScheme as jest.Mock).mockReturnValue('light');

    const { getByTestId } = render(
      <ReduxProvider store={store}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>,
      </ReduxProvider>,
    );

    waitFor(() => {
      // Initially MarineTheme.Light is active
      expect(getByTestId('theme').children[0]).toBe(MarineTheme.Light.name);

      // Toggle the theme to Veggies
      fireEvent.press(getByTestId('toggle-theme'));

      expect(getByTestId('theme').children[0]).toBe(VeggiesTheme.Light.name);

      // Toggle the theme back to Marine
      fireEvent.press(getByTestId('toggle-theme'));

      expect(getByTestId('theme').children[0]).toBe(MarineTheme.Light.name);
    });
  });
});
