import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {ExtraInfo} from '../ExtraInfo';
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

// Mock the useStyles hook
jest.mock('../styleSheet', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    safeView: {flex: 1, padding: 16},
    subject: {fontSize: 14, fontWeight: 'bold'},
    info: {fontSize: 12},
  })),
}));

// Create a mock for ThemeContext
const mockTheme = {
  colors: {
    textPrimary: 'black',
    textSecondary: 'gray',
  },
};

describe('ExtraInfo', () => {
  it('renders correctly with provided info', () => {
    const info = {
      Feature1: ['Detail 1a', 'Detail 1b'],
      Feature2: ['Detail 2a'],
      Feature3: ['Detail 3a', 'Detail 3b', 'Detail 3c'],
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <ExtraInfo info={info} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if all the text is rendered correctly
      expect(getByText('Feature1')).toBeTruthy();
      expect(getByText('✓ Detail 1a')).toBeTruthy();
      expect(getByText('✓ Detail 1b')).toBeTruthy();

      expect(getByText('Feature2')).toBeTruthy();
      expect(getByText('✓ Detail 2a')).toBeTruthy();

      expect(getByText('Feature3')).toBeTruthy();
      expect(getByText('✓ Detail 3a')).toBeTruthy();
      expect(getByText('✓ Detail 3b')).toBeTruthy();
      expect(getByText('✓ Detail 3c')).toBeTruthy();
    });
  });

  it('renders nothing if info is not provided', () => {
    const {UNSAFE_root} = render(
      <ThemeContext.Provider value={mockTheme}>
        <ExtraInfo info={null} />
      </ThemeContext.Provider>,
    );

    // Check that the container is empty
    expect(UNSAFE_root?.children?.length ?? 0).toBe(0);
  });

  it('handles empty info object correctly', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <ExtraInfo info={{}} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check that no feature text is rendered
      expect(getByText('Feature1')).toBeFalsy();
      expect(getByText('Feature2')).toBeFalsy();
      expect(getByText('Feature3')).toBeFalsy();
    });
  });
});
