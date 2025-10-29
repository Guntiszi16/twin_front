import { render, screen, fireEvent } from "@testing-library/react";
import { RadioButtonInput } from "./index";

describe("RadioButtonInput", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const defaultProps = {
    data: { selection: "option1" },
    component: {
      comp_id: "selection",
      options: [
        { value: "option1", label: "Option 1" },
        { value: "option2", label: "Option 2" },
        { value: "option3", label: "Option 3" },
      ],
    },
    args: {},
    onChange: mockOnChange,
  };

  it("Should render the component", () => {
    render(<RadioButtonInput {...defaultProps} />);

    expect(screen.getByLabelText("Option 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Option 2")).toBeInTheDocument();
    expect(screen.getByLabelText("Option 3")).toBeInTheDocument();
  });

  it("Should pass the correct value to the radio group", () => {
    render(<RadioButtonInput {...defaultProps} />);

    const selectedRadio = screen.getByLabelText("Option 1") as HTMLInputElement;

    expect(selectedRadio.checked).toBe(true);
  });

  it("Should call onChange when a radio button is selected", () => {
    render(<RadioButtonInput {...defaultProps} />);

    const option2Radio = screen.getByLabelText("Option 2");
    fireEvent.click(option2Radio);

    expect(mockOnChange).toHaveBeenCalledWith(
      defaultProps.component,
      "option2"
    );
  });
});
