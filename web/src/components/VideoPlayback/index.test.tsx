// VideoPlayback.test.tsx
import React from "react";
import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { VideoPlayback } from "."; // Adjust path as needed
import { useDispatch, useSelector } from "react-redux";
import ReactPlayer from "react-player";

// Mock ReactPlayer
jest.mock("react-player", () =>
  jest.fn(() => <div data-testid="mock-react-player" />)
);

// Mock useDispatch and useSelector from Redux
const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  useDispatch: () => mockDispatch,
  useSelector: jest.fn(),
}));

describe("VideoPlayback Component", () => {
  const mockComponent = {
    id: "video-1",
    video_url: "https://www.dropbox.com/s/video.mp4?dl=0",
    rewind_skip_seconds: 10,
  };

  beforeEach(() => {
    (useSelector as unknown as jest.Mock).mockImplementation((callback) =>
      callback({
        message: { activeVideoId: "video-1" },
        chat: { textChat: "" },
      })
    );
    mockDispatch.mockClear();
  });

  it("renders the video player", () => {
    render(<VideoPlayback component={mockComponent} />);

    waitFor(() => {
      // Check if ReactPlayer is rendered
      expect(screen.getByTestId("mock-react-player")).toBeInTheDocument();
    });
  });

  it("dispatches setActiveVideoId when video plays", () => {
    render(<VideoPlayback component={mockComponent} />);

    waitFor(() => {
      const reactPlayer = screen.getByTestId("mock-react-player");

      // Simulate the onPlay event
      fireEvent.play(reactPlayer);

      // Expect setActiveVideoId to be dispatched with the correct video ID
      expect(mockDispatch).toHaveBeenCalledWith({
        type: "message/setActiveVideoId",
        payload: "video-1",
      });
    });
  });

  it("dispatches setActiveVideoId(undefined) when video pauses", () => {
    render(<VideoPlayback component={mockComponent} />);

    waitFor(() => {
      const reactPlayer = screen.getByTestId("mock-react-player");

      // Simulate the onPause event
      fireEvent.pause(reactPlayer);

      // Expect setActiveVideoId to be dispatched with undefined when paused
      expect(mockDispatch).toHaveBeenCalledWith({
        type: "message/setActiveVideoId",
        payload: undefined,
      });
    });
  });

  it("displays an error message when the video fails to load", () => {
    render(<VideoPlayback component={mockComponent} />);

    waitFor(() => {
      const reactPlayer = screen.getByTestId("mock-react-player");

      // Simulate the onError event
      fireEvent.error(reactPlayer);

      // Check for the presence of an error message (setErrorMessage state change)
      expect(screen.getByText(/error/)).toBeInTheDocument();
    });
  });
});
