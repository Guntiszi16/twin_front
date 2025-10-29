import React from "react";
import { render } from "@testing-library/react-native";
import { UserSettings } from ".";
import { useThemeContext } from "../../providers";

jest.mock("../../providers", () => ({
  useThemeContext: jest.fn(),
}));

describe("UserSettings", () => {
  const mockToggleTheme = jest.fn();
  const mockChangeFontScale = jest.fn();

  beforeEach(() => {
    // Set up the default mock implementation for useThemeContext
    //@ts-ignore
    useThemeContext.mockReturnValue({
      theme: { name: "light" },
      toggleTheme: mockToggleTheme,
      changeFontScale : mockChangeFontScale
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("calls toggleTheme with correct theme_name when theme_name differs from current theme", () => {
    const themeName = "dark";
    render(<UserSettings args={{ theme_name: themeName }} />);

    expect(mockToggleTheme).toHaveBeenCalledWith(themeName);
  });

  test("does not call toggleTheme if theme_name matches the current theme", () => {
    render(<UserSettings args={{ theme_name: "light" }} />);

    expect(mockToggleTheme).not.toHaveBeenCalled();
  });

  test("does not call toggleTheme if theme_name is undefined", () => {
    render(<UserSettings args={{ theme_name: undefined }} />);

    expect(mockToggleTheme).not.toHaveBeenCalled();
  });
});
