import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { HotelExtraInfoProvider, useExtraInfoTooltip } from "..";
import { act } from "react-dom/test-utils";

// Mock the ExtraInfo component
jest.mock("../../components", () => ({
  ExtraInfo: ({ info }: { info: any }) => (
    <div data-testid="extra-info">{JSON.stringify(info)}</div>
  ),
}));

// Mock the useOnClickOutside hook
jest.mock("../../hooks", () => ({
  useOnClickOutside: jest.fn(),
}));

const TestComponent = () => {
  const { openExtraInfo, closeExtraInfo, isOpen } = useExtraInfoTooltip();

  return (
    <div>
      <button
        onClick={() =>
          openExtraInfo({ detail: "test info" }, { x: 100, y: 100 })
        }
        data-testid="open-btn"
      >
        Open Info
      </button>
      <button onClick={closeExtraInfo} data-testid="close-btn">
        Close Info
      </button>
      {isOpen && <span data-testid="modal-open">Modal is Open</span>}
    </div>
  );
};

describe("HotelExtraInfoProvider", () => {
  it("should render children", () => {
    render(
      <HotelExtraInfoProvider>
        <div data-testid="child">Child Component</div>
      </HotelExtraInfoProvider>
    );

    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("should open and close the extra info modal", () => {
    render(
      <HotelExtraInfoProvider>
        <TestComponent />
      </HotelExtraInfoProvider>
    );

    const openBtn = screen.getByTestId("open-btn");
    const closeBtn = screen.getByTestId("close-btn");

    // Initially, the modal should not be open
    expect(screen.queryByTestId("modal-open")).not.toBeInTheDocument();

    // Open the modal
    act(() => {
      fireEvent.click(openBtn);
    });
    expect(screen.getByTestId("modal-open")).toBeInTheDocument();
    expect(screen.queryAllByTestId("extra-info")[0]).toHaveTextContent(
      "test info"
    );

    // Close the modal
    act(() => {
      fireEvent.click(closeBtn);
    });
    expect(screen.queryByTestId("modal-open")).not.toBeInTheDocument();
  });

  it("should close the modal when clicked outside", () => {
    const useOnClickOutside = require("../../hooks").useOnClickOutside;

    render(
      <HotelExtraInfoProvider>
        <TestComponent />
      </HotelExtraInfoProvider>
    );

    const openBtn = screen.getByTestId("open-btn");

    // Open the modal
    act(() => {
      fireEvent.click(openBtn);
    });
    expect(screen.getByTestId("modal-open")).toBeInTheDocument();

    // Simulate click outside to close the modal
    act(() => {
      useOnClickOutside.mock.calls[0][1](); // This calls the `closeExtraInfo` callback
    });
    expect(screen.queryByTestId("modal-open")).not.toBeInTheDocument();
  });
});
