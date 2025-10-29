import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { ActionButton } from "./index";
import { useSocketContext } from "../../providers";

// Mock the useSocketContext and its return value
jest.mock("../../providers", () => ({
  useSocketContext: jest.fn(),
}));

describe("ActionButton", () => {
  const mockMessageId = "test-message-id";
  const mockData = { key: "value" };
  const mockSendUiComponentAction = jest.fn();

  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();

    // Set up the mock return value for useSocketContext
    (useSocketContext as jest.Mock).mockReturnValue({
      sendUiComponentAction: mockSendUiComponentAction,
    });
  });

  it("should render the button with default styles", () => {
    const mockComponent = {
      comp_id: "test-component-id",
      label: "Click Me",
      action: "test-action",
    };

    render(
      <ActionButton
        messageid={mockMessageId}
        component={mockComponent}
        data={mockData}
      />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveStyle({
      backgroundColor: "#148898",
      color: "#000000",
    });
  });

  it("should render the button with custom styles", () => {
    const mockComponent = {
      comp_id: "test-component-id",
      label: "Click Me",
      action: "test-action",
      backgroundColor: "#FFEF9F",
      textColor: "#A1865E",
    };

    render(
      <ActionButton
        messageid={mockMessageId}
        component={mockComponent}
        data={mockData}
      />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveStyle({
      backgroundColor: "rgb(255, 239, 159)",
      color: "rgb(161, 134, 94)",
    });
  });

  it("should call sendUiComponentAction on button click", () => {
    const mockComponent = {
      comp_id: "test-component-id",
      label: "Click Me",
      action: "test-action",
    };

    render(
      <ActionButton
        messageid={mockMessageId}
        component={mockComponent}
        data={mockData}
      />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(mockSendUiComponentAction).toHaveBeenCalledWith(
      mockMessageId,
      mockComponent.comp_id,
      mockComponent.action,
      mockData,
      {}
    );
  });
});
