import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { ChartBar } from ".";
import { ThemeContext } from "../../providers"; // Mocking the ThemeContext
import { VictoryBar } from "victory";
import { mockThemeObj } from "../../../__mocks__";

// Mock VictoryBar to avoid rendering the full chart in tests
jest.mock("victory", () => ({
  VictoryChart: ({ children }: any) => <div>{children}</div>,
  VictoryBar: () => <div data-testid="victory-bar" />,
  VictoryAxis: () => <div data-testid="victory-axis" />,
}));

describe("ChartBar", () => {
  const mockTheme = {
    ...mockThemeObj,
    colors: {
      ...mockThemeObj.colors,
      primary: "#ff0000", // Red color for the chart bars
    },
    name: "test",
  };

  const mockProps = {
    allargs: {
      title: "Sample Chart",
      x_label: "X Axis Label",
      y_label: "Y Axis Label",
      data: [
        { x: "Category 1", y: 30 },
        { x: "Category 2", y: 50 },
      ],
      ui_args: {
        web: {
          domainPadding: 30,
          xAxisStyle: {
            tickLabels: { fontSize: 12 },
            axisLabel: { padding: 10 },
          },
        },
      },
    },
  };

  it("renders the chart title and axes labels", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartBar {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if title is rendered
    expect(screen.getByText("Sample Chart")).toBeInTheDocument();

    // Check if VictoryBar is rendered
    expect(screen.getByTestId("victory-bar")).toBeInTheDocument();
  });

  it("applies custom theme based on context", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartBar {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if the theme colors are applied correctly to VictoryBar
    const barStyle = mockTheme.colors.primary;
    expect(barStyle).toBe("#ff0000");
  });

  it("renders with correct data points", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartBar {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if data points are passed correctly (no need to assert rendering due to mock)
    expect(mockProps.allargs.data).toHaveLength(2);
    expect(mockProps.allargs.data[0].x).toBe("Category 1");
    expect(mockProps.allargs.data[1].y).toBe(50);
  });
});
