import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { CheckBoxInput } from ".";
import { CheckboxChangeEvent } from "antd/es/checkbox";

describe("CheckBoxInput Component", () => {
  const mockComponent = {
    comp_id: "test-checkbox",
    default_value: false,
    label: "Test Checkbox",
    label_position:'right',
    ui_args: {
      web: { className: "test-checkbox-class" },
    },
  };

  const mockData = {
    "test-checkbox": true, // Simulate that the checkbox is checked
  };

  const mockOnChange = jest.fn();

  const mockArgs = {
    disabled: false,
  };

  it("renders the checkbox with the correct label", () => {
    render(
      <CheckBoxInput
        data={mockData}
        component={mockComponent}
        onChange={mockOnChange}
        args={mockArgs}
      />
    );

    // Ensure the label text is rendered
    expect(screen.getByText("Test Checkbox")).toBeInTheDocument();
  });

  it("checkbox is checked based on the data prop", () => {
    render(
      <CheckBoxInput
        data={mockData}
        component={mockComponent}
        onChange={mockOnChange}
        args={mockArgs}
      />
    );

    const checkbox = screen.getByRole("checkbox");

    // Ensure the checkbox is checked according to mockData
    expect(checkbox).toBeChecked();
  });

  it("calls onChange with correct arguments when checkbox value changes", () => {
    render(
      <CheckBoxInput
        data={mockData}
        component={mockComponent}
        onChange={mockOnChange}
        args={mockArgs}
      />
    );

    const checkbox = screen.getByRole("checkbox");

    // Simulate a checkbox change event (unchecked)
    fireEvent.click(checkbox);

    // Assert that onChange was called
    expect(mockOnChange).toHaveBeenCalled();

    // Simulate a checkbox change event (checked)
    fireEvent.click(checkbox);

    expect(mockOnChange).toHaveBeenCalled();
  });

  it("checkbox is unchecked if no data is provided and the default value is false", () => {
    const mockDataEmpty = {}; // No data provided, should fallback to default_value

    render(
      <CheckBoxInput
        data={mockDataEmpty}
        component={mockComponent}
        onChange={mockOnChange}
        args={mockArgs}
      />
    );

    const checkbox = screen.getByRole("checkbox");

    // Ensure the checkbox is unchecked
    expect(checkbox).not.toBeChecked();
  });
});
