import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {WithExtra} from '../WithExtra'; // Update the import path as necessary
import {ThemeContext} from '../../../providers'; // Mock the ThemeContext
import useStyles from '../styleSheet'; // Import the style hook
import {Text} from 'react-native';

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

// Mock the useStyles hook
jest.mock('../styleSheet', () =>
  jest.fn(() => ({
    flex: {flex: 1},
    flexItem: {flex: 1, margin: 10},
  })),
);

describe('WithExtra', () => {
  const mockTheme = {
    colors: {
      primary: '#000000',
    },
  };

  it('renders children correctly', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtra extra={null} onClick={() => {}}>
          <Text>Child Content</Text>
        </WithExtra>
      </ThemeContext.Provider>,
    );

    // Ensure child content is rendered
    expect(getByText('Child Content')).toBeTruthy();
  });

  it('renders extra content when provided', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtra extra={<Text>Extra Content</Text>} onClick={() => {}}>
          <Text>Child Content</Text>
        </WithExtra>
      </ThemeContext.Provider>,
    );

    // Check that the extra content is rendered
    expect(getByText('Extra Content')).toBeTruthy();
  });

  it('calls onClick when extra content is pressed', () => {
    const mockOnClick = jest.fn();

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtra extra={<Text>Press Me</Text>} onClick={mockOnClick}>
          <Text>Child Content</Text>
        </WithExtra>
      </ThemeContext.Provider>,
    );

    // Simulate a press event
    fireEvent.press(getByText('Press Me'));

    // Ensure the onClick function was called
    expect(mockOnClick).toHaveBeenCalled();
  });
});
