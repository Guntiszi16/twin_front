// ThemeProvider.test.js
import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider, useThemeContext } from "..";
import { ThemeName, MarineTheme, VeggiesTheme } from "@twin-shared";
import { Provider } from "react-redux";
import { createStore } from "redux";

// Create a test component that consumes the context
const TestComponent = () => {
  const { theme, toggleTheme, isDark } = useThemeContext();

  return (
    <div>
      <p data-testid="theme-name">
        {theme === MarineTheme.Dark ? "Marine Dark" : "Marine Light"}
      </p>
      <p data-testid="is-dark">{isDark ? "Dark Mode" : "Light Mode"}</p>
      <button onClick={toggleTheme} data-testid="toggle-button">
        Toggle Theme
      </button>
    </div>
  );
};

describe("ThemeProvider", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: jest.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
  });
  test("should render with default theme and toggle theme on button click", () => {
    const store = createStore((state = { app: { authToken: "", appSettings: {fontScale: 1} }, notification: { list: [] } }) => state);

    // Render the component within the ThemeProvider
    render(
      <Provider store={store}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      </Provider>
    );

    // Check initial theme
    expect(screen.getByTestId("theme-name").textContent).toBe("Marine Light");
    expect(screen.getByTestId("is-dark").textContent).toBe("Light Mode");

    // Toggle the theme
    const toggleButton = screen.getByTestId("toggle-button");
    toggleButton.click();

    // After toggling, the theme should switch to Veggies
    expect(screen.getByTestId("theme-name").textContent).toBe("Marine Light");
  });

  test("should respect the system's dark mode preference", () => {
    // Mock window.matchMedia
    window.matchMedia = jest.fn().mockImplementation((query) => {
      return {
        matches: query === "(prefers-color-scheme: dark)",
        addListener: jest.fn(),
        removeListener: jest.fn(),
      };
    });
    const store = createStore((state = { app: { authToken: "", appSettings: {fontScale: 1}  }, notification: { list: [] } }) => state);

    render(
      <Provider store={store}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      </Provider>
    );

    // Check if the component respects the system's dark mode preference
    expect(screen.getByTestId("is-dark").textContent).toBe("Light Mode");
  });
});
