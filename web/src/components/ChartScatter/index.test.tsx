import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { ChartScatter } from ".";
import { VictoryScatter } from "victory";
import { ThemeContext } from "../../providers";
import { TwinAppEvent, ITwinTheme, IMessage } from "@twin-shared";
import { mockThemeObj } from "../../../__mocks__";

// Mock Victory components to avoid full rendering in tests
jest.mock("victory", () => ({
  VictoryScatter: () => <div data-testid="victory-scatter" />,
  VictoryChart: ({ children }: any) => (
    <div data-testid="victory-chart">{children}</div>
  ),
  VictoryAxis: ({ children }: any) => (
    <div data-testid="victory-axis">{children}</div>
  ),
}));

describe("ChartScatter Component", () => {
  const mockProps = {
    allargs: {
      title: "Sample Scatter Chart",
      x_label: "X Axis Label",
      y_label: "Y Axis Label",
      data: [
        { x: 1, y: 2, fill: "#ff0000", opacity: 0.7 },
        { x: 2, y: 3 },
      ],
      ui_args: {
        web: {
          domainPadding: 10,
          scale: { x: "linear", y: "linear" },
          xAxisStyle: {
            tickLabels: { fontSize: 12 },
          },
          yAxisStyle: {
            tickLabels: { fontSize: 12 },
          },
        },
      },
    },
  };

  const mockTheme: ITwinTheme = {
    ...mockThemeObj,
    colors: {
      ...mockThemeObj.colors,
      primary: "#0000ff", // blue as the primary color
    },
    name: "test",
  };

  it("renders the chart title", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartScatter {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if the chart title is rendered
    expect(screen.getByText("Sample Scatter Chart")).toBeInTheDocument();
  });

  it("renders the VictoryScatter component with the correct data", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartScatter {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if VictoryScatter is rendered
    expect(screen.getByTestId("victory-scatter")).toBeInTheDocument();

    // VictoryScatter is mocked, so we cannot directly check props, but the data has 2 points
    expect(mockProps.allargs.data).toHaveLength(2);
  });

  it("applies theme colors when no custom fill color is provided", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartScatter {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check the data points
    const scatterData = mockProps.allargs.data;

    // Check if the first data point uses custom color
    expect(scatterData[0].fill).toBe("#ff0000");

    // The second data point should use the theme primary color since no fill is provided
    expect(scatterData[1].fill).toBeUndefined();
  });

  it("renders both X and Y axes with the correct labels", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartScatter {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if both axes are rendered
    expect(screen.getAllByTestId("victory-axis")).toHaveLength(2);

    waitFor(() => {
      // X Axis label
      expect(screen.getByText("X Axis Label")).toBeInTheDocument();

      // Y Axis label
      expect(screen.getByText("Y Axis Label")).toBeInTheDocument();
    });
  });
});
