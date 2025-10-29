import {IosRecorder} from '../IosRecorder'; // Adjust the path based on your project
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import RNFS from 'react-native-fs';
import {Buffer} from 'buffer';
import {waitFor} from '@testing-library/react-native';

jest.mock('react-native-audio-recorder-player', () => {
  return jest.fn().mockImplementation(() => ({
    setSubscriptionDuration: jest.fn(),
    startRecorder: jest.fn(),
    stopRecorder: jest.fn(),
    addRecordBackListener: jest.fn(),
    removeRecordBackListener: jest.fn(),
  }));
});

jest.mock('react-native-fs', () => ({
  readFile: jest.fn(),
  DocumentDirectoryPath: '/mocked/document/directory/path',
}));

describe('IosRecorder', () => {
  let recorder;
  let onChunkMock;

  beforeEach(() => {
    onChunkMock = jest.fn();
    recorder = new IosRecorder(1, onChunkMock); // Mock chunk duration and onChunk callback
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize the recorder by starting and stopping it', async () => {
    const startSpy = jest.spyOn(recorder, '_start');
    const stopSpy = jest.spyOn(recorder, '_stop');

    await recorder.init();

    waitFor(() => {
      expect(startSpy).toHaveBeenCalledTimes(1);
      expect(stopSpy).toHaveBeenCalledTimes(1);
    });
  });

  it('should start the recorder and set subscription duration', async () => {
    await recorder._start();

    expect(recorder._recorder.setSubscriptionDuration).toHaveBeenCalledWith(1); // 1 is the chunkDuration set in the constructor
    expect(recorder._recorder.startRecorder).toHaveBeenCalled();
  });

  it('should handle recording logic in _record method', async () => {
    const seqNo = 1;
    await recorder._record(seqNo);

    expect(recorder._recorder.startRecorder).toHaveBeenCalledWith(
      expect.any(String),
      expect.any(Object),
    );
    expect(recorder._recorder.addRecordBackListener).toHaveBeenCalled();
  });

  it('should process file on _onFile method', async () => {
    const mockFilePath = '/mocked/document/directory/path/mock-file.wav';
    const mockSeqNo = 1;
    const mockFileData = 'mockedBase64Data';

    RNFS.readFile.mockResolvedValueOnce(mockFileData);

    await recorder._onFile(mockFilePath, mockSeqNo);

    expect(RNFS.readFile).toHaveBeenCalledWith(mockFilePath, 'base64');
    expect(onChunkMock).toHaveBeenCalledWith(
      Buffer.from(mockFileData, 'base64'),
      mockSeqNo,
    );
  });

  it('should generate correct file path in _path method', () => {
    const seqNo = 1;
    const filePath = recorder._path(seqNo);

    expect(filePath).toBe(
      `file://${RNFS.DocumentDirectoryPath}/${recorder._uniqueFileName}-p${seqNo}.wav`,
    );
  });

  it('should use correct configuration in _config getter', () => {
    const config = recorder._config;

    expect(config).toEqual({
      AVFormatIDKeyIOS: undefined,
      AVEncoderAudioQualityKeyIOS: undefined,
      AVLinearPCMBitDepthKeyIOS: undefined,
      AVModeIOS: undefined,
      AVSampleRateKeyIOS: 16000, 
      AVNumberOfChannelsKeyIOS: 1,
    });
  });
});
