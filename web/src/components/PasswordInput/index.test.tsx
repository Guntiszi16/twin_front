import { render, screen, fireEvent } from "@testing-library/react";
import { PasswordInput } from "./index";

describe("NumberInput", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const defaultProps = {
    data: { password: "secret" },
    component: { comp_id: "password", placeholder: "Enter password" },
    args: {},
    onChange: mockOnChange,
  };

  it("Should render the component", () => {
    render(<PasswordInput {...defaultProps} />);

    expect(screen.getByPlaceholderText("Enter password")).toBeInTheDocument();
  });

  it("Should pass the correct value to the input field", () => {
    render(<PasswordInput {...defaultProps} />);

    const input = screen.getByPlaceholderText(
      "Enter password"
    ) as HTMLInputElement;

    expect(input.value).toBe("secret");
  });

  it("Should call onChange when the value changes", () => {
    render(<PasswordInput {...defaultProps} />);

    const input = screen.getByPlaceholderText("Enter password");
    fireEvent.change(input, { target: { value: "new screat" } });

    expect(mockOnChange).toHaveBeenCalledWith(
      defaultProps.component,
      "new screat"
    );
  });
});
