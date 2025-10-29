import { WebRecorder } from "../WebRecorder";
import { RecordRTCPromisesHandler, StereoAudioRecorder } from "recordrtc";
import { WavConfig } from "@twin-shared";

const mockStartRecording = jest.fn();
const mockStopRecording = jest.fn();
const mockReset = jest.fn();
const mockDestroy = jest.fn();


// Mock the dependencies
jest.mock("recordrtc", () => ({
  RecordRTCPromisesHandler: function () {
    return {
      startRecording: mockStartRecording,
      stopRecording: mockStopRecording,
      reset: mockReset,
      destroy: mockDestroy,
    };
  },
  StereoAudioRecorder: jest.fn(),
}));

// Mock navigator.mediaDevices.getUserMedia
Object.defineProperty(navigator, "mediaDevices", {
  value: {
    getUserMedia: jest.fn().mockResolvedValue({}),
  },
});

describe("WebRecorder", () => {
  let recorder: WebRecorder;

  beforeEach(() => {
    recorder = new WebRecorder(5, jest.fn());
    jest.clearAllMocks();
  });

  it("should initialize the media stream on init", async () => {
    await recorder.init();

    expect(navigator.mediaDevices.getUserMedia).toHaveBeenCalledWith({
      video: false,
      audio: true,
    });
    expect(recorder["_stream"]).not.toBeNull();
  });

  it("should start recording with RecordRTCPromisesHandler on _start", async () => {
    await recorder.init();
    await recorder["_start"]();

    expect(mockStartRecording).toHaveBeenCalled();
    expect(recorder["_recorder"]?.startRecording).toHaveBeenCalled();
  });


  it("should stop recording and wait for chunk duration on _stop", async () => {
    jest.useFakeTimers();
    await recorder.init();
    await recorder["_start"]();
    const stopPromise = recorder["_stop"]();
    jest.advanceTimersByTime(recorder.chunkDuration * 1000);
    await stopPromise;
    expect(mockStopRecording).toHaveBeenCalled();
    jest.useRealTimers();
  });
 

  it("should process the blob and call onChunk on _onBlob", async () => {
    const mockOnChunk = jest.fn();
    recorder.onChunk = mockOnChunk;
    const blob = new Blob(["test"]);
    blob.arrayBuffer = jest.fn();
    await recorder["_onBlob"](blob, 1);

    expect(mockOnChunk).toHaveBeenCalled();
  });

  it("should return correct config in _config", () => {
    const config = recorder["_config"];

    expect(config).toEqual({
      type: "audio",
      mimeType: "audio/wav",
      disableLogs: true,
      timeSlice: recorder.chunkDuration * 1000,
      recorderType: StereoAudioRecorder,
      audioBitsPerSecond: 512_000,
      desiredSampRate: WavConfig.sampleRate,
      numberOfAudioChannels: WavConfig.channels as 1 | 2,
      ondataavailable: expect.any(Function),
    });
  });
});
