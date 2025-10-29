import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DateRangeInput } from "./index";
import dayjs from "dayjs";
import { convertDateTime, formatDateTime } from "../../utility";

jest.mock("../../utility", () => ({
  convertDateTime: jest.fn(),
  formatDateTime: jest.fn(),
  getMinMaxDateFromRules: jest.fn().mockReturnValue({ 
      minDate: undefined, 
      maxDate: undefined 
    }),
    getMinMaxTimeFromRules: jest.fn().mockReturnValue({ minTime: undefined, maxTime: undefined }),
    disableTimeFromMinMaxTime: jest.fn().mockReturnValue({}),
}));

describe("DrateRangeInput", () => {
  const mockOnChange = jest.fn();
  const mockFormatDateTime = formatDateTime as jest.Mock;
  const mockConvertDateTime = convertDateTime as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockComponent = {
    comp_id: "date",
    granularity: "day",
    placeholder: "Select date",
  };
  const mockData = ["2024-08-14T00:00:00Z", "2024-08-24T00:00:00Z"];

  it("Should renders Correctly with Required Props", () => {
    render(
      <DateRangeInput
        component={mockComponent}
        data={mockData}
        onChange={mockOnChange}
        args={undefined}
      />
    );

    const inputElements = screen.getAllByPlaceholderText("Select date");
    expect(inputElements.length).toBe(2);
    expect(inputElements[0]).toBeInTheDocument();
    expect(inputElements[1]).toBeInTheDocument();
  });

  it("should set the picker to 'date' when granularity is 'day'", () => {
    render(
      <DateRangeInput
        component={mockComponent}
        data={mockData}
        onChange={mockOnChange}
        args={undefined}
      />
    );

    const inputElements = screen.getAllByPlaceholderText("Select date");

    expect(inputElements.length).toBe(2);

    inputElements.forEach((input) => {
      const pickerWrapper = input.closest(".ant-picker");

      expect(pickerWrapper).toBeInTheDocument();
      expect(pickerWrapper).toHaveClass("ant-picker-range");
    });
  });

  it("should call onChange with formatted date when date is selected", async () => {
    mockConvertDateTime.mockImplementation((value) => value);
    mockFormatDateTime.mockImplementation((date) => date);

    render(
      <DateRangeInput
        component={{ ...mockComponent, granularity: "date" }}
        data={mockData}
        onChange={mockOnChange}
        args={undefined}
      />
    );

    const rangePickerInput = screen.getAllByPlaceholderText("Select date");
    userEvent.type(rangePickerInput[0], "2024-08-14{Enter}");
    userEvent.type(rangePickerInput[1], "2024-08-24{Enter}");

    const selectedDates = [dayjs("2024-08-14"), dayjs("2024-08-24")];

    waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, selectedDates);
    });
  });
});
