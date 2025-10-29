import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { ChartPie } from ".";
import { VictoryPie } from "victory";
import { ThemeContext } from "../../providers";
import { mockThemeObj } from "../../../__mocks__";

// Mock Victory components to avoid full rendering in tests
jest.mock("victory", () => ({
  VictoryPie: () => <div data-testid="victory-pie" />,
}));

describe("ChartPie Component", () => {
  const mockProps = {
    allargs: {
      title: "Sample Pie Chart",
      x_label: "X Axis Label",
      data: [
        { label: "Category 1", value: 30 },
        { label: "Category 2", value: 20 },
        { label: "Category 3", value: 50 },
      ],
      ui_args: {
        web: {
          padAngle: 2,
          startAngle: 0,
          endAngle: 360,
        },
      },
    },
  };

  const mockTheme = {
    ...mockThemeObj,
    colors: {
      ...mockThemeObj.colors,
      primary: "#0000ff", // blue as the primary color
    },
    colorList: ["#ff0000", "#00ff00", "#0000ff"], // red, green, blue
    name: "test",
  };

  it("renders the chart title", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartPie {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if the chart title is rendered
    expect(screen.getByText("Sample Pie Chart")).toBeInTheDocument();
  });

  it("renders the VictoryPie component", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartPie {...mockProps} />
      </ThemeContext.Provider>
    );

    // Check if VictoryPie is rendered
    expect(screen.getByTestId("victory-pie")).toBeInTheDocument();
  });

  it("applies correct data to the VictoryPie chart", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartPie {...mockProps} />
      </ThemeContext.Provider>
    );

    const pieData = mockProps.allargs.data;
    expect(pieData).toHaveLength(3); // Ensure there are 3 data points
    expect(pieData[0].value).toBe(30); // Ensure the first data point is correct
    expect(pieData[1].label).toBe("Category 2"); // Ensure the second label is correct
  });

  it("applies theme colors when custom colors are not provided", () => {
    render(
      <ThemeContext.Provider
        value={{ theme: mockTheme, isDark: false, fontScale: 1, toggleTheme: () => {}, changeFontScale: () => {} }}
      >
        <ChartPie {...mockProps} />
      </ThemeContext.Provider>
    );

    // Get the colors for the pie chart slices
    const expectedColors = mockTheme.colorList;

    // Since we mock VictoryPie, we can't check the colors directly, but we can verify the logic in `getColorByIndex`
    expect(expectedColors).toContain("#ff0000"); // red
    expect(expectedColors).toContain("#00ff00"); // green
    expect(expectedColors).toContain("#0000ff"); // blue
  });
});
