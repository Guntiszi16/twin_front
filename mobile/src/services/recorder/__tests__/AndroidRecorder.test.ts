import {Buffer} from 'buffer';
import AudioRecord from 'react-native-audio-record';
import {AndroidRecorder} from '../AndroidRecorder'; // Adjust path accordingly
import {WavConfig} from '@twin-shared';
import {waitFor} from '@testing-library/react-native';

jest.mock('react-native-audio-record', () => ({
  init: jest.fn(),
  on: jest.fn(),
  start: jest.fn(),
  stop: jest.fn(),
}));

describe('AndroidRecorder', () => {
  let recorder;
  let onChunkMock;

  beforeEach(() => {
    onChunkMock = jest.fn();
    recorder = new AndroidRecorder(1, onChunkMock); // Mock chunk duration and onChunk callback
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize and start recording', async () => {
    const dataListener = jest.fn();
    AudioRecord.on.mockImplementation((event, callback) => {
      if (event === 'data') {
        dataListener.mockImplementation(callback);
      }
    });

    await recorder._start();

    expect(AudioRecord.init).toHaveBeenCalledWith({
      sampleRate: WavConfig.sampleRate,
      channels: WavConfig.channels,
      bitsPerSample: 16,
      audioSource: 6,
      wavFile: expect.any(String),
    });

    expect(AudioRecord.start).toHaveBeenCalled();
    expect(AudioRecord.on).toHaveBeenCalledWith('data', expect.any(Function));

    // Simulate receiving data
    const mockData = Buffer.from('mockedData', 'utf-8').toString('base64');
    dataListener(mockData); // Call the mock data listener

    expect(recorder._buffer.length).toBeGreaterThan(0);
  });

  it('should stop recording and flush buffer', async () => {
    const flushBufferSpy = jest.spyOn(recorder, '_flushBuffer');

    await recorder._start(); // Start to initialize data listener
    await recorder._stop();

    waitFor(() => {
      expect(AudioRecord.stop).toHaveBeenCalled();
      expect(flushBufferSpy).toHaveBeenCalled();
      expect(recorder._seqNo).toBe(1); // Sequence number reset after stop
      expect(recorder._buffer.length).toBe(0); // Buffer should be reset
    });
  });

  it('should flush buffer when the buffer size exceeds the flush threshold', async () => {
    const shouldFlushBufferSpy = jest.spyOn(recorder, '_shouldFlushBuffer');
    const flushBufferSpy = jest.spyOn(recorder, '_flushBuffer');

    // Mock data size larger than flush size to trigger a flush
    const largeData = Buffer.alloc(recorder._bufferFlushSize + 1).toString(
      'base64',
    );
    AudioRecord.on.mockImplementation((event, callback) => {
      if (event === 'data') callback(largeData);
    });

    await recorder._start();

    expect(shouldFlushBufferSpy).toHaveBeenCalled();
    expect(flushBufferSpy).toHaveBeenCalled();
    expect(onChunkMock).toHaveBeenCalled();
    expect(recorder._buffer.length).toBe(0); // Buffer should be reset after flush
  });

  it('should not flush buffer if size does not exceed threshold', async () => {
    const flushBufferSpy = jest.spyOn(recorder, '_flushBuffer');

    // Mock small data to not trigger a flush
    const smallData = Buffer.alloc(recorder._bufferFlushSize - 10).toString(
      'base64',
    );
    AudioRecord.on.mockImplementation((event, callback) => {
      if (event === 'data') callback(smallData);
    });

    await recorder._start();

    expect(flushBufferSpy).not.toHaveBeenCalled();
    expect(recorder._buffer.length).toBeGreaterThan(0); // Buffer should hold data
  });

  it('should return the correct configuration', () => {
    const config = recorder._config;

    expect(config).toEqual({
      sampleRate: WavConfig.sampleRate,
      channels: WavConfig.channels,
      bitsPerSample: 16,
      audioSource: 6,
      wavFile: expect.any(String), // File name generated internally
    });
  });
});
