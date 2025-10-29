import { fireEvent, render, screen } from "@testing-library/react";
import { SelectInput } from "./index";
import "@testing-library/jest-dom";

describe("SelectInput", () => {
  const mockOnChange = jest.fn();

  const mockComponent = {
    id: "select",
    placeholder: "Select an option",
    options: [
      { value: "option1", label: "Option 1" },
      { value: "option2", label: "Option 2" },
    ],
  };
  const mockData = { select: "option1" };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call onChange with the correct arguments when selection changes", () => {
    render(
      <SelectInput
        data={mockData}
        component={mockComponent}
        args={{}}
        allowMultiSelect={false}
        onChange={mockOnChange}
      />
    );

    fireEvent.mouseDown(screen.getByRole("combobox"));
    fireEvent.click(screen.getByText("Option 2"));

    expect(mockOnChange).toHaveBeenCalledWith(mockComponent, "option2");
  });
});
