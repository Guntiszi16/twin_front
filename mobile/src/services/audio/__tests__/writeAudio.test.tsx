// writeAudio.test.ts

import RNFS from 'react-native-fs';
import WriteAudio from '../writeAudio'; // Adjust the import based on your file structure

jest.mock('react-native-fs', () => ({
  writeFile: jest.fn(),
  DocumentDirectoryPath: '/mock/path',
}));

describe('WriteAudio', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('writes audio file successfully', async () => {
    const mockData = 'mockBase64AudioData';
    const audioFilePath = '/mock/path/audio.mp3';

    // Mock the writeFile method to resolve successfully
    RNFS.writeFile.mockResolvedValueOnce(undefined);

    const result = await WriteAudio(mockData);

    expect(RNFS.writeFile).toHaveBeenCalledWith(audioFilePath, mockData, 'base64');
    expect(result).toBe(audioFilePath);
  });

  it('handles write file error', async () => {
    const mockData = 'mockBase64AudioData';
    const audioFilePath = '/mock/path/audio.mp3';

    // Mock the writeFile method to reject with an error
    const errorMessage = 'Write error';
    RNFS.writeFile.mockRejectedValueOnce(new Error(errorMessage));

    // Temporarily spy on console.error to verify error handling
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

    const result = await WriteAudio(mockData);

    expect(RNFS.writeFile).toHaveBeenCalledWith(audioFilePath, mockData, 'base64');
    expect(consoleErrorSpy).toHaveBeenCalledWith('Error recording file:', expect.any(Error));
    expect(result).toBeUndefined(); // Expect the function to return undefined on error

    // Restore the console.error function
    consoleErrorSpy.mockRestore();
  });
});