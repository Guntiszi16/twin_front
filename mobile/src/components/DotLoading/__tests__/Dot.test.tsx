import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {Animated} from 'react-native';
import Dot from '../Dot'; // Adjust the path to match your project structure
import {ThemeContext} from '../../../providers';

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

// Mocking the Animated API to return the value directly for tests
jest.mock('react-native/Libraries/Animated/Animated', () => {
  const ActualAnimated = jest.requireActual(
    'react-native/Libraries/Animated/Animated',
  );
  return {
    ...ActualAnimated,
    View: ActualAnimated.View,
    interpolate: jest.fn(value => value),
  };
});

describe('Dot', () => {
  const mockAnimation = new Animated.Value(0);
  const mockTheme = {
    colors: {
      textPrimary: '#000000',
      textSecondary: '#FFFFFF',
    },
  };

  it('renders Dot component correctly with animation', () => {
    // Mock the theme context value
    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Dot animation={mockAnimation} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the dot component renders properly
      const dot = getByTestId('dot'); // Assuming you will add testID to the Dot component
      expect(dot).toBeTruthy();

      // Check if the style is applied correctly based on the animation
      expect(dot.props.style[1].width).toEqual(mockAnimation);
      expect(dot.props.style[1].height).toEqual(mockAnimation);
      expect(dot.props.style[1].backgroundColor).toEqual(mockAnimation);
    });
  });
});
