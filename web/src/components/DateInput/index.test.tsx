import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DateInput } from "./index";
import dayjs from "dayjs";
import { formatDateTime } from "../../utility";
import { DatePicker } from 'antd';

jest.mock("../../utility", () => ({
  convertDateTime: jest.fn(),
  formatDateTime: jest.fn(),
  getMinMaxDateFromRules: jest.fn().mockReturnValue({ 
      minDate: undefined, 
      maxDate: undefined 
    }),
  getMinMaxTimeFromRules: jest.fn().mockReturnValue({ minTime: undefined, maxTime: undefined }),
  disableTimeFromMinMaxTime: jest.fn().mockReturnValue({}),
  getDateFormat:jest.fn().mockReturnValue({}),
   
}));

describe("DrateInput", () => {
  const mockOnChange = jest.fn();
  const mockFormatDateTime = formatDateTime as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("Should renders Correctly with Required Props", () => {
    const mockComponent = {
      comp_id: "date",
      granularity: "date",
      placeholder: "Select date",
    };
    const mockData = { date: "2024-08-14T00:00:00Z" };

    render(
      <DateInput
        component={mockComponent}
        data={mockData}
        onChange={() => {}}
        args={undefined}
      />
    );

    expect(screen.getByPlaceholderText("Select date")).toBeInTheDocument();
  });

  it("Should Displays Correct Initial Value", () => {
    const mockComponent = {
      comp_id: "date",
      granularity: "date",
      placeholder: "Select date",
    };
    const dataMock = { date: "2024-08-14T00:00:00Z" };

    render(
      <DateInput
        component={mockComponent}
        data={dataMock}
        onChange={() => {}}
        args={undefined}
      />
    );

    // Get the input element
    const inputElement = screen.getByPlaceholderText(
      "Select date"
    ) as HTMLInputElement;

    waitFor(() => {
      expect(inputElement).toHaveValue("2024/08/14");
    });
  });

  it("Should Handles Null or Undefined Data Correctly", () => {
    const mockComponent = {
      comp_id: "date",
      granularity: "date",
      placeholder: "Select date",
    };
    const mockData = { date: null };

    render(
      <DateInput
        component={mockComponent}
        data={mockData}
        onChange={() => {}}
        args={undefined}
      />
    );
    expect(screen.getByPlaceholderText("Select date")).toHaveValue("");
  });

  it("Should call onChange with formatted date", () => {
    const mockComponent = {
      comp_id: "date",
      granularity: "day",
      placeholder: "Select date",
    };

    const mockData = {
      date: "2024-08-23",
    };

    mockFormatDateTime.mockReturnValue("2024-08-23T00:00:00");

    const { getByPlaceholderText } = render(
      <DateInput
        data={mockData}
        component={mockComponent}
        onChange={mockOnChange}
        args={{}}
      />
    );

    const datePicker = getByPlaceholderText("Select date");
    
    userEvent.type(datePicker, "2024-08-23{Enter}")

    waitFor(() => {
      expect(mockFormatDateTime).toHaveBeenCalledWith(
        "2024-08-23",
        mockComponent
      );
      expect(mockOnChange).toHaveBeenCalledWith(
        mockComponent,
        "2024-08-23T00:00:00"
      );
      expect(mockFormatDateTime).toHaveBeenCalled()
    });
  });
});
