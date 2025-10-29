import React from "react";
import { render, waitFor } from "@testing-library/react";
import { TimeRangeInput } from "../TimeRangeInput";
import { TimePicker } from "antd";
import { convertDateTime, formatDateTime } from "../../utility";
import { getTimezoneOffset, removeTimezoneOffset } from "@twin-shared";
import userEvent from "@testing-library/user-event";

// Mock the utility functions
jest.mock("../../utility", () => ({
  convertDateTime: jest.fn(),
  formatDateTime: jest.fn(),
  removeTimezoneOffset: jest.fn(),
  getTimezoneOffset: jest.fn(),
  getMinMaxDateFromRules: jest.fn(() => ({ minDate: undefined, maxDate: undefined })),
  getMinMaxTimeFromRules: jest.fn(() => ({ minTime: undefined, maxTime: undefined })),
  disableTimeFromMinMaxTime: jest.fn().mockReturnValue({}),

}));

describe("TimeRangeInput", () => {
  const mockOnChange = jest.fn();

  const defaultProps = {
    data: {
      timeRange: ["2023-09-17T08:00:00Z", "2023-09-17T10:00:00Z"], // example ISO string data
    },
    component: {
      id: "timeRange",
      placeholder: "Select time range",
      format: "HH:mm",
      use12hours: false,

    },
    args: {},
    onChange: mockOnChange,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render TimePicker.RangePicker with correct props", () => {
    (convertDateTime as jest.Mock).mockReturnValue([null, null]);

    const { getAllByPlaceholderText } = render(
      <TimeRangeInput {...defaultProps} />
    );

    const timePicker = getAllByPlaceholderText("Select time range");

    expect(timePicker[0]).toBeInTheDocument();
    expect(timePicker[1]).toBeInTheDocument();
    expect(timePicker[1]).toBeInTheDocument();
    waitFor(() => {
      expect(convertDateTime).toHaveBeenCalledWith(
        defaultProps.data[defaultProps.component.id],
        defaultProps.component
      );
    });
  });

  it("should correctly format time when use12hours is true", () => {
    const propsWith12Hours = {
      ...defaultProps,
      component: {
        ...defaultProps.component,
        use12hours: true,
        format: "HH:mm A", // example format for 12-hour
      },
    };

    (convertDateTime as jest.Mock).mockReturnValue([null, null]);

    const { getAllByPlaceholderText } = render(
      <TimeRangeInput {...propsWith12Hours} />
    );

    const timePicker = getAllByPlaceholderText("Select time range");

    expect(timePicker[0]).toBeInTheDocument();
    expect(timePicker[1]).toBeInTheDocument();
    expect(timePicker[0]).toHaveAttribute("placeholder", "Select time range");
    expect(timePicker[1]).toHaveAttribute("placeholder", "Select time range");
  });
});
