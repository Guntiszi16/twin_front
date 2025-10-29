import {waitFor} from '@testing-library/react-native';
import playAudio from '../playAudio';
import Sound from 'react-native-sound';

jest.mock('react-native-permissions', () =>
  require('react-native-permissions/mock'),
);

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('react-native-fs', () => {
  return {
    mkdir: jest.fn(),
    moveFile: jest.fn(),
    copyFile: jest.fn(),
    pathForBundle: jest.fn(),
    pathForGroup: jest.fn(),
    getFSInfo: jest.fn(),
    getAllExternalFilesDirs: jest.fn(),
    unlink: jest.fn(),
    exists: jest.fn(),
    stopDownload: jest.fn(),
    resumeDownload: jest.fn(),
    isResumable: jest.fn(),
    stopUpload: jest.fn(),
    completeHandlerIOS: jest.fn(),
    readDir: jest.fn(),
    readDirAssets: jest.fn(),
    existsAssets: jest.fn(),
    readdir: jest.fn(),
    setReadable: jest.fn(),
    stat: jest.fn(),
    readFile: jest.fn(),
    read: jest.fn(),
    readFileAssets: jest.fn(),
    hash: jest.fn(),
    copyFileAssets: jest.fn(),
    copyFileAssetsIOS: jest.fn(),
    copyAssetsVideoIOS: jest.fn(),
    writeFile: jest.fn(),
    appendFile: jest.fn(),
    write: jest.fn(),
    downloadFile: jest.fn(),
    uploadFiles: jest.fn(),
    touch: jest.fn(),
    MainBundlePath: jest.fn(),
    CachesDirectoryPath: jest.fn(),
    DocumentDirectoryPath: jest.fn(),
    ExternalDirectoryPath: jest.fn(),
    ExternalStorageDirectoryPath: jest.fn(),
    TemporaryDirectoryPath: jest.fn(),
    LibraryDirectoryPath: jest.fn(),
    PicturesDirectoryPath: jest.fn(),
  };
});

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

jest.mock('react-native-sound', () => {
  const mSound = jest.fn().mockImplementation((path, basePath, callback) => {
    callback(null); // No error
  });

  mSound.prototype.play = jest.fn(callback => callback(true));
  mSound.prototype.stop = jest.fn();
  mSound.prototype.release = jest.fn();

  return mSound;
});

describe('playAudio', () => {
  let soundInstance: Sound;

  beforeEach(() => {
    soundInstance = new Sound('test.mp3', '', jest.fn());
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('plays the audio successfully', () => {
    playAudio('test.mp3').then(result => {
      expect(Sound).toHaveBeenCalledWith('test.mp3', '', expect.any(Function));
      expect(soundInstance.play).toHaveBeenCalled();
      expect(result).toBe(true); // Audio played successfully
    });
  });

  it('releases and stops the sound if a sound is already playing', async () => {
    // Simulate an existing sound instance
    soundInstance.play = jest.fn(callback => callback(true));

    playAudio('test.mp3').then(() => {
      expect(soundInstance.stop).toHaveBeenCalled();
      expect(soundInstance.release).toHaveBeenCalled();
      expect(Sound).toHaveBeenCalledTimes(1);
      expect(soundInstance.play).toHaveBeenCalled();
    });
  });

});
