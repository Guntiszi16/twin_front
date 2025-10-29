import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { SliderInput } from "./index";

describe("SliderInput", () => {
  const mockOnChange = jest.fn();
  const mockComponent = { comp_id: "slider", min_val: 0, max_val: 100, step: 1 };
  const mockData = { slider: 50 };

  beforeAll(() => {
    global.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render the slider with correct initial values", () => {
    render(
      <SliderInput
        data={mockData}
        component={mockComponent}
        onChange={mockOnChange}
      />
    );

    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("50")).toBeInTheDocument();
  });

  // it("should call onChange with the correct arguments when slider value changes", () => {
  //     render(<SliderInput data={mockData} component={mockComponent} onChange={mockOnChange} />);

  //     const slider = screen.getByRole("slider");
  //     fireEvent.change(slider, { target: { value: 60 } });

  //     expect(mockOnChange).toHaveBeenCalledWith(mockComponent, 60);
  // });

  it("should apply the correct class names for styling", () => {
    const { container } = render(
      <SliderInput
        data={mockData}
        component={mockComponent}
        onChange={mockOnChange}
      />
    );

    expect(container.querySelector(".horizontal-slider")).toBeInTheDocument();
    expect(container.querySelector(".uiSlider-thumb")).toBeInTheDocument();
    expect(container.querySelector(".uiSlider-track")).toBeInTheDocument();
  });
});
