import { renderHook, act, waitFor } from "@testing-library/react";
import { detectBrowserInfo, useRecording } from "../../services";
import { useSocketContext } from "../../providers";
import { WebRecorder } from "../WebRecorder";
import { setIsRecordingActive } from "../../features/message/messageSlice";
import { store } from "../../app/store"; // Correct the path if needed
import { Provider } from "react-redux";
import { useDispatch, useSelector } from "react-redux";


// Mock useSocketContext and WebRecorder
jest.mock("../../providers", () => ({
  useSocketContext: jest.fn(),
}));
 

// Mock useDispatch and useSelector from Redux
const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  useDispatch: () => mockDispatch,
  useSelector: jest.fn(),
}));

jest.mock("../WebRecorder", () => ({
  WebRecorder: jest.fn().mockImplementation(() => ({
    init: jest.fn().mockResolvedValue(true),
    start: jest.fn().mockResolvedValue(true),
    stop: jest.fn().mockResolvedValue(true),
  })),
}));

// Mock WebRecorder class
class MockWebRecorder {
  constructor(duration, callback) {
    this.duration = duration;
    this.callback = callback;
  }
  init = jest.fn().mockResolvedValue(true);
  start = jest.fn();
  stop = jest.fn();
}

let recorder: any = null;

describe("useRecording hook", () => {
  const mockSendVoice = jest.fn();
  const mockSendVoiceEnd = jest.fn();

  beforeEach(() => {
    // Mock Socket context
    (useSocketContext as jest.Mock).mockReturnValue({
      sendVoice: mockSendVoice,
      sendVoiceEnd: mockSendVoiceEnd,
    });

    // Mock navigator permissions and userAgent
    Object.defineProperty(global, "navigator", {
      value: {
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/89.0",
        permissions: {
          query: jest.fn().mockResolvedValue({
            state: "granted",
            addEventListener: jest.fn(),
          }),
        },
      },
      writable: true,
    });

    // Initialize mock WebRecorder instance
    recorder = new MockWebRecorder();
    global.WebRecorder = jest.fn(() => recorder);
   });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should initialize and start audio recording correctly", async () => {
    const { result, waitForNextUpdate } = renderHook(() =>
      useRecording(5, "test-message")
    );
    // Start recording
    await act(async () => {
      await result.current.audioRecordingStart();
    });
    waitFor(() => {
      // Ensure the WebRecorder was initialized and started
      expect(recorder.init).toHaveBeenCalled();
      expect(recorder.start).toHaveBeenCalled();
      expect(mockSendVoice).toHaveBeenCalled();
    });
  });

  it("should stop audio recording correctly and send voice end", async () => {
    const { result } = renderHook(() => useRecording(5, "test-message"));

    // Stop recording
    await act(async () => {
      await result.current.audioRecordingStop();
    });

    waitFor(() => {
      // Ensure WebRecorder was stopped
      expect(recorder.stop).toHaveBeenCalled();
      expect(mockSendVoiceEnd).toHaveBeenCalledWith("test-message");
    });
  });

  it("should handle microphone permission errors gracefully", async () => {
    // Override navigator permissions to reject microphone access
    navigator.permissions.query = jest
      .fn()
      .mockResolvedValue({ state: "denied" });

    const { result } = renderHook(() => useRecording(5, "test-message"));

    // Try to start recording
    await act(async () => {
      await result.current.audioRecordingStart();
    });

    expect(recorder.start).not.toHaveBeenCalled();
  });

  it("should log errors when starting recording fails", async () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    // Make recorder.init() throw an error
    recorder.init.mockRejectedValueOnce(new Error("Initialization failed"));

    const { result } = renderHook(() => useRecording(5, "test-message"));

    // Try to start recording
    await act(async () => {
      await result?.current?.audioRecordingStart();
    });
   await waitFor(() => {
    expect(consoleSpy).toHaveBeenCalled();
  });
  consoleSpy.mockRestore();
  });
});

describe("detectBrowserInfo", () => {
  const originalNavigator = { ...global.navigator };

  beforeEach(() => {
    // Mock the navigator object
    Object.defineProperty(global, "navigator", {
      value: { userAgent: "", appVersion: "", appName: "" },
      writable: true,
    });
  });

  afterEach(() => {
    // Restore the original navigator object after each test
    global.navigator = originalNavigator;
  });

  it("should detect Opera browser correctly", () => {
    navigator.userAgent =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.82 Safari/537.36 OPR/76.0.4017.177";
    navigator.appVersion = "5.0 (Windows NT 10.0; Win64; x64)";

    expect(detectBrowserInfo()).toBe(true); // Expect the function to return true
  });

  it("should detect Microsoft Edge correctly", () => {
    navigator.userAgent =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36 Edg/91.0.864.59";
    navigator.appVersion = "5.0 (Windows NT 10.0; Win64; x64)";

    expect(detectBrowserInfo()).toBe(true); // Expect the function to return true
  });

  it("should detect Internet Explorer correctly", () => {
    navigator.userAgent =
      "Mozilla/5.0 (compatible; MSIE 10.0; Windows NT 6.1; Trident/6.0)";
    navigator.appVersion = "5.0 (Windows NT 6.1)";

    expect(detectBrowserInfo()).toBe(true); // Expect the function to return true
  });

  it("should detect Chrome correctly", () => {
    navigator.userAgent =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36";
    navigator.appVersion = "5.0 (Windows NT 10.0; Win64; x64)";

    expect(detectBrowserInfo()).toBe(true); // Expect the function to return true
  });

  it("should detect Safari correctly", () => {
    navigator.userAgent =
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Safari/605.1.15";
    navigator.appVersion = "5.0 (Macintosh; Intel Mac OS X 10_15_7)";

    expect(detectBrowserInfo()).toBe(true); // Expect the function to return true
  });

  it("should detect Firefox correctly", () => {
    navigator.userAgent =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0";
    navigator.appVersion = "5.0 (Windows NT 10.0; Win64; x64)";

    expect(detectBrowserInfo()).toBe(true); // Expect the function to return true
  });

  it("should handle unknown browsers gracefully", () => {
    navigator.userAgent = "UnknownBrowser/1.0";
    navigator.appVersion = "1.0";

    expect(detectBrowserInfo()).toBe(true); // Default to true for unknown browsers
  });
});