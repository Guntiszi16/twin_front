import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { PulseCircle } from "./index";

describe("Label", () => {
  const defaultProps = {
    color: "red",
    style: { width: "50px", height: "50px" },
  };

  it("Should render the component with default styles", () => {
    render(<PulseCircle {...defaultProps} />);

    const circleElement = screen.getByTestId("test");

    expect(circleElement).toBeInTheDocument();
    expect(circleElement).toHaveClass("circle", "pulse");
  });

  it("Should render the component with custom styles", () => {
    const customStyle = { border: "2px solid black", background: "blue" };
    render(<PulseCircle {...defaultProps} style={customStyle} />);

    const circleElement = screen.getByTestId("test");

    expect(circleElement).toHaveStyle("border: 2px solid black");
    expect(circleElement).toHaveStyle("background : blue");
  });

  it("Should render children correctly", () => {
    render(
      <PulseCircle {...defaultProps}>
        <span>Child Element</span>
      </PulseCircle>
    );

    const childElement = screen.getByText("Child Element");

    expect(childElement).toBeInTheDocument();
  });
});
