import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { RangeSliderInput } from "."; // Adjust the import path
import ReactSlider from "react-slider";

// Mock ReactSlider to simplify testing
jest.mock("react-slider", () => (props) => (
  <div
    {...props}
    data-testid="react-slider"
    onClick={() => {
      if (props.onChange) {
        props.onChange([props.min + 10, props.max - 10]); // Simulate slider change
      }
    }}
  >
    {props.children}
    {props.defaultValue.map((value: number, index: number) =>
      props.renderThumb(
        {
          className: props.thumbClassName,
          key: index,
          role: "slider",
          "aria-valuenow": value,
          "aria-labelledby":
            index === 0 ? "first-slider-label" : "second-slider-label",
          "aria-valuetext": `Thumb value ${value}`,
          onClick: () => props.handleThumbMove(50), // Simulate changing value to 50 on click
        },
        { valueNow: value }
      )
    )}
  </div>
));

describe("RangeSliderInput", () => {
  const mockOnChange = jest.fn();

  const component = {
    min_val: 0,
    max_val: 100,
    step: 1,
    default_value: [20, 80],
  };

  const data = {}; // Add mock data if needed

  it("renders RangeSliderInput with correct min and max values", () => {
    render(
      <RangeSliderInput
        data={data}
        component={component}
        onChange={mockOnChange}
      />
    );

    expect(screen.getByText(component.min_val)).toBeInTheDocument();
    expect(screen.getByText(component.max_val)).toBeInTheDocument();
  });

  it("calls onChange with correct values when slider is changed", () => {
    render(
      <RangeSliderInput
        data={data}
        component={component}
        onChange={mockOnChange}
      />
    );

    const slider = screen.getByTestId("react-slider");
    fireEvent.click(slider); // Simulate clicking the slider to trigger onChange

    expect(mockOnChange).toHaveBeenCalledWith(component, [10, 90]); // Expected values based on the mock implementation
  });

  it("slider displays correct default value", () => {
    render(
      <RangeSliderInput
        data={data}
        component={component}
        onChange={mockOnChange}
      />
    );

    const slider = screen.getByTestId("react-slider");
    waitFor(() => {
      expect(slider).toHaveTextContent(`${component.default_value[0]}`);
      expect(slider).toHaveTextContent(`${component.default_value[1]}`);
    });
  });

  it("should render with default values", () => {
    render(<RangeSliderInput  data={data} component={component} onChange={mockOnChange} />);

    // Check if min and max labels are rendered correctly
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();

    // Check if the default value is correctly set
    const thumbs = screen.getAllByRole("slider");
    expect(thumbs[0]).toHaveAttribute("aria-valuenow", "20");
    expect(thumbs[1]).toHaveAttribute("aria-valuenow", "80");

    // Check aria-labelledby
    expect(thumbs[0]).toHaveAttribute("aria-labelledby", "first-slider-label");
    expect(thumbs[1]).toHaveAttribute("aria-labelledby", "second-slider-label");

    // Check aria-valuetext
    expect(thumbs[0]).toHaveAttribute("aria-valuetext", "Thumb value 20");
    expect(thumbs[1]).toHaveAttribute("aria-valuetext", "Thumb value 80");
  });

});
