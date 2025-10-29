// writeAndPlayAudio.test.ts

import WriteAudio from '../writeAudio';
import playAudio from '../playAudio';
import writeAndPlayAudio from '../writePlayAudio';

jest.mock('../writeAudio'); // Mock WriteAudio
jest.mock('../playAudio'); // Mock playAudio

jest.mock('react-native-fs', () => ({
  writeFile: jest.fn(),
  DocumentDirectoryPath: '/mock/path',
}));

jest.mock('react-native-sound', () => {
  class SoundMock {
    constructor(path, type, callback) {}
  }

  SoundMock.prototype.setVolume = jest.fn();
  SoundMock.prototype.setNumberOfLoops = jest.fn();
  SoundMock.prototype.play = jest.fn();
  SoundMock.prototype.stop = jest.fn();

  SoundMock.setCategory = jest.fn();

  return SoundMock;
});

describe('writeAndPlayAudio', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('writes audio and plays it successfully', async () => {
    const mockData = 'mockBase64AudioData';
    const mockPath = '/mock/path/audio.mp3';

    // Mock WriteAudio to resolve with a path
    (WriteAudio as jest.Mock).mockResolvedValueOnce(mockPath);

    // Mock playAudio to resolve successfully
    (playAudio as jest.Mock).mockResolvedValueOnce(undefined);

    await writeAndPlayAudio(mockData);

    expect(WriteAudio).toHaveBeenCalledWith(mockData);
    expect(playAudio).toHaveBeenCalledWith(mockPath);
    expect(playAudio).toHaveBeenCalledTimes(1);
  });

  it('handles error when playing audio', async () => {
    const mockData = 'mockBase64AudioData';
    const mockPath = '/mock/path/audio.mp3';

    // Mock WriteAudio to resolve with a path
    (WriteAudio as jest.Mock).mockResolvedValueOnce(mockPath);

    // Mock playAudio to reject with an error
    const errorMessage = 'Play error';
    (playAudio as jest.Mock).mockRejectedValueOnce(new Error(errorMessage));

    // Temporarily spy on console.error to verify error handling
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

    await writeAndPlayAudio(mockData);

    expect(WriteAudio).toHaveBeenCalledWith(mockData);
    expect(playAudio).toHaveBeenCalledWith(mockPath);

    // Restore the console.error function
    consoleErrorSpy.mockRestore();
  });

  it('does not play audio if WriteAudio returns null', async () => {
    const mockData = 'mockBase64AudioData';

    // Mock WriteAudio to resolve with null
    (WriteAudio as jest.Mock).mockResolvedValueOnce(null);

    await writeAndPlayAudio(mockData);

    expect(WriteAudio).toHaveBeenCalledWith(mockData);
    expect(playAudio).not.toHaveBeenCalled(); // Ensure playAudio is not called
  });
});
