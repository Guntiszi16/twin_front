import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { SubmitButton } from "./index";

describe("SubmitButton", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render the button with default styles", () => {
    const mockComponent = {
      id: "test-component-id",
      backgroundColor: "",
      textColor: "",
    };

    const { getByRole } = render(<SubmitButton component={mockComponent} />);

    const button = getByRole("button");
    expect(button).toHaveStyle({
      backgroundColor: "#DD7E6B",
      color: "#808080",
    });
  });

  it("should render the button with custom styles", () => {
    const mockComponent = {
      id: "test-component-id",
      backgroundColor: "#FFEF7F",
      textColor: "#A1855E",
    };

    const { getByRole } = render(<SubmitButton component={mockComponent} />);

    const button = getByRole("button");
    expect(button).toHaveStyle({ backgroundColor: "rgb(255, 239, 127)" });
    expect(button).toHaveStyle({ color: "rgb(161, 133, 94)" });
  });

  it("should render the button with default label", () => {
    const mockComponent = {
      id: "test-component-id",
      backgroundColor: "#FFEF9F",
      textColor: "#A1865E",
    };

    const { container } = render(<SubmitButton component={mockComponent} />);

    const icon = container.querySelector(".send-icon");
    expect(icon).toBeInTheDocument();
  });

  it("should render the button with custom label", () => {
    const mockComponent = {
      id: "test-component-id",
      label: "Submit",
    };

    const { getByText } = render(<SubmitButton component={mockComponent} />);

    const button = getByText("Submit");
    expect(button).toBeInTheDocument();
  });
});
