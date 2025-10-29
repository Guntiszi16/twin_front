import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { TimeInput } from "./index";
import * as Utility from "../../utility";
import dayjs from "dayjs";
import userEvent from "@testing-library/user-event";

jest.mock("../../utility", () => ({
  convertDateTime: jest.fn(),
  formatDateTime: jest.fn(),
  removeTimezoneOffset: jest.fn(),
  getTimezoneOffset: jest.fn(),   
  getMinMaxTimeFromRules: jest.fn().mockReturnValue({ 
      minTime: undefined, 
      maxTime: undefined 
    }),
  disableTimeFromMinMaxTime: jest.fn().mockReturnValue({}),

}));

describe("TimeInput", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("Should render TimeInput with the correct placeholder", () => {
    const mockComponent = {
      placeholder: "Select Time",
      id: "time1",
      format: "HH:mm",
    };

    render(
      <TimeInput
        data={{}}
        component={mockComponent}
        onChange={mockOnChange}
        onChangeText={mockOnChange}
        args={{}}
      />
    );

    const timePicker = screen.getByPlaceholderText("Select Time");
    expect(timePicker).toBeInTheDocument();
  });

  it("should convert the data value using convertDateTime", () => {
    const mockDayjsObject = dayjs("2024-08-22T12:00:00Z"); // Ensure this is a valid dayjs object
    jest.spyOn(Utility, "convertDateTime").mockReturnValue(mockDayjsObject);

    const mockComponent = { id: "time1", format: "HH:mm" };
    const mockData = { time1: "2024-08-22T12:00:00Z" };

    render(
      <TimeInput
        data={mockData}
        component={mockComponent}
        onChange={jest.fn()}
        onChangeText={jest.fn()} 
        args={{}}
      />
    );

    waitFor(() => {
      expect(Utility.convertDateTime).toHaveBeenCalledWith(
        mockData.time1,
        mockComponent
      );
    });
  });

  it("should call onChange with formatted time", () => {
    const formatDateTimeMock = jest
      .spyOn(Utility, "formatDateTime")
      .mockReturnValue("12:00");
    const onChangeMock = jest.fn();
    const mockComponent = { id: "time1", format: "HH:mm" };

    const { container } = render(
      <TimeInput
        data={{}}
        component={mockComponent}
        onChange={onChangeMock}
        onChangeText={onChangeMock}

        args={{}}
      />
    );

    const timePicker = container.querySelector("input");
    userEvent.type(timePicker, "12:00{Enter}");

    waitFor(() => {
      expect(formatDateTimeMock).toHaveBeenCalledWith(
        expect.anything(),
        mockComponent
      );
      expect(onChangeMock).toHaveBeenCalledWith(mockComponent, "12:00");
    });
  });

  it("should convert the data value based on use12hours", () => {
    const mockDayjsObject = dayjs("2024-08-22T12:00:00Z"); // Ensure this is a valid dayjs object
    jest.spyOn(Utility, "convertDateTime").mockReturnValue(mockDayjsObject);

    const mockComponent = { id: "time1", format: "HH:mm", use12hours: true };
    const mockData = { time1: "2024-08-22T12:00:00Z" };

    render(
      <TimeInput
        data={mockData}
        component={mockComponent}
        onChange={jest.fn()}
        onChangeText={jest.fn()}

        args={{}}
      />
    );

    waitFor(() => {
      expect(Utility.convertDateTime).toHaveBeenCalledWith(
        mockData.time1,
        mockComponent
      );
    });
  });
});
