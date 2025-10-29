import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {Dot} from '../Dot'; // Path to your Dot component
import {ThemeContext} from '../../../providers'; // Path to ThemeContext provider
import {AppText} from '../../AppText'; // Path to AppText component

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

describe('Dot', () => {
  const mockTheme = {
    colors: {
      textPrimary: '#000000',
    },
  };

  const mockStyles = {
    dot: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: '#ccc',
      justifyContent: 'center',
      alignItems: 'center',
    },
  };

  it('renders correctly with given props and theme context', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Dot num={42} styles={mockStyles} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the correct number is rendered
      const numberElement = getByText('42');
      expect(numberElement).toBeTruthy();
    });
  });

  it('applies the correct styles from props', () => {
    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Dot num={42} styles={mockStyles} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the correct styles are applied to the dot View
      const dotElement = getByTestId('dot-view');
      expect(dotElement.props.style).toMatchObject(mockStyles.dot);
    });
  });

  it('uses the theme from context to apply text color', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Dot num={42} styles={mockStyles} />
      </ThemeContext.Provider>,
    );
    waitFor(() => {
      const textElement = getByText('42');
      // Check if the text color from the theme is applied
      expect(textElement.props.style).toEqual({color: '#000000', fontSize: 12});
    });
  });
});
