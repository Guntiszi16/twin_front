import { act, fireEvent, render, screen } from "@testing-library/react";
import { ServerState } from "./index";
import "@testing-library/jest-dom";
import { useSocketContext } from "../../providers";
import { TwinAppEvent } from "@twin-shared";
import { ReactComponent as ArrowRotateIcon } from "@twin-shared/lib/assets/arrowRotate.svg";

// Mock useSocketContext
jest.mock("../../providers", () => ({
  useSocketContext: jest.fn(),
}));

describe("ServerState", () => {
  let mockReconnect: jest.Mock;
  const mockIsOnline = jest.fn();
  let mockSocketContext: any;

  beforeEach(() => {
    mockReconnect = jest.fn();
    (useSocketContext as jest.Mock).mockReturnValue({
      isOnline: mockIsOnline(),
      reconnect: mockReconnect,
    });
  });

  it("should not render if the server is online", () => {
    (useSocketContext as jest.Mock).mockReturnValue({
      ...mockSocketContext,
      isOnline: true,
    });

    const { container } = render(<ServerState />);
    expect(container).toBeEmptyDOMElement();
  });

  it("Should render Disconnect message when offline", () => {
    mockIsOnline.mockReturnValue(false);

    render(<ServerState />);

    expect(screen.queryByText(/Disconnect server.../)).toBeInTheDocument();
  });

  it("should display reconnecting message when reconnection is in progress", () => {
    render(<ServerState />);

    act(() => {
      window.dispatchEvent(new CustomEvent(TwinAppEvent.onReconnecting));
    });

    expect(screen.getByText("Connecting to server...")).toBeInTheDocument();
  });

  it("should display connection error message when a connection error occurs", () => {
    render(<ServerState />);

    act(() => {
      window.dispatchEvent(new CustomEvent(TwinAppEvent.onConnectionError));
    });

    expect(screen.getByText("Connection was lost...")).toBeInTheDocument();
  });

  it("Should render Paper component when offline", () => {
    mockIsOnline.mockReturnValue(false);

    render(<ServerState />);

    expect(screen.getByText(/Disconnect server.../)).toBeInTheDocument();
  });

  it("Should triggers reconnect function when click reconnect button", () => {
    mockIsOnline.mockReturnValue(false);

    render(<ServerState />);

    const reconnectButton = screen.getByTestId("test-id");
    fireEvent.click(reconnectButton);
    expect(mockReconnect).toHaveBeenCalled();
  });

  it("should apply spin animation when reconnecting", () => {
    render(<ServerState />);

    act(() => {
      window.dispatchEvent(new CustomEvent(TwinAppEvent.onReconnecting));
    });

    const reconnectButton = screen.getByTestId("test-id");
    expect(reconnectButton).toHaveClass("animate-spin");
  });

  it("Should dispatch CustomEvent when offline after 200ms", () => {
    mockIsOnline.mockReturnValue(false);
    jest.useFakeTimers();

    const dispatchEventSpy = jest.spyOn(window, "dispatchEvent");
    render(<ServerState />);

    // Fast-forward until all timers have been executed
    jest.runAllTimers();

    // Check if dispatchEvent was called with the correct CustomEvent
    expect(dispatchEventSpy).toHaveBeenCalledWith(expect.any(CustomEvent));
    expect(dispatchEventSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TwinAppEvent.onScrollToEnd,
      })
    );

    jest.useRealTimers();
  });

  it("should remove event listeners on unmount", () => {
    const removeEventListenerSpy = jest.spyOn(window, "removeEventListener");

    const { unmount } = render(<ServerState />);

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalled();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });
});
