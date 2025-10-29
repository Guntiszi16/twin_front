import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {Animated} from 'react-native';
import {DotLoading} from '..'; // Adjust the path to match your project structure
import {ThemeContext} from '../../../providers'; // Adjust the path to match your project structure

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

jest.mock('react-native/Libraries/Animated/Animated', () => {
  const ActualAnimated = jest.requireActual(
    'react-native/Libraries/Animated/Animated',
  );
  return {
    ...ActualAnimated,
    timing: jest.fn((value, config) => ({
      start: jest.fn(),
    })),
    loop: jest.fn(),
    sequence: jest.fn(),
    stagger: jest.fn(),
  };
});

describe('DotLoading', () => {
  const mockTheme = {
    colors: {
      textPrimary: '#000000',
      textSecondary: '#FFFFFF',
    },
  };

  it('renders three Dot components', () => {
    const {getAllByTestId} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DotLoading />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if three Dot components are rendered
      const dots = getAllByTestId('dot'); // Assuming you will add testID to Dot component
      expect(dots.length).toBe(3);
    });
  });

  it('starts animations on mount', () => {
    render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DotLoading />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Ensure the animations are being started
      expect(Animated.loop).toHaveBeenCalled();
      expect(Animated.stagger).toHaveBeenCalled();
      expect(Animated.sequence).toHaveBeenCalledTimes(3);
    });
  });
});
