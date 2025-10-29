import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { NumberInput } from "./index";

describe("NumberInput", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const defaultProps = {
    data: { amount: 10 },
    component: {
      comp_id: "amount",
      placeholder: "Enter amount",
      validation_rules: { min: 0, max: 100 },
      step: 5,
    },
    onChange: mockOnChange,
    args: {},
  };

  it("Should render the  component", () => {
    render(<NumberInput {...defaultProps} />);

    expect(screen.getByPlaceholderText("Enter amount")).toBeInTheDocument();
  });

  it("Should render with correct placeholder", () => {
    render(<NumberInput {...defaultProps} />);

    const input = screen.getByPlaceholderText("Enter amount");

    expect(input).toHaveAttribute("placeholder", "Enter amount");
  });

  it("Should pass the correct value to the input field", () => {
    render(<NumberInput {...defaultProps} />);

    const input = screen.getByPlaceholderText(
      "Enter amount"
    ) as HTMLInputElement;

    expect(input.value).toBe("10");
  });

  it("Should call onChange when the value changes", () => {
    render(<NumberInput {...defaultProps} />);

    const input = screen.getByPlaceholderText("Enter amount");
    fireEvent.change(input, { target: { value: 20 } });

    expect(mockOnChange).toHaveBeenCalledWith(defaultProps.component, 20);
  });

  it("applies the correct min, max, and step values", () => {
    render(<NumberInput {...defaultProps} />);

    const input = screen.getByPlaceholderText(
      "Enter amount"
    ) as HTMLInputElement;

    waitFor(() => {
      expect(input).toBeInTheDocument();
      expect(input.min).toBe("0");
      expect(input.max).toBe("100");
      expect(input.step).toBe("5");
    });
  });
});
