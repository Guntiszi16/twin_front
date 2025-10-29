import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {FlightMultiSegment} from '../FlightMultiSegment';
import {ThemeContext} from '../../../providers';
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
jest.mock('../styleSheet', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    font12: {fontSize: 12},
    text: {color: 'black'},
  })),
}));

// Create a mock for ThemeContext
const mockTheme = {
  colors: {
    textPrimary: 'black',
  },
};

describe('FlightMultiSegment', () => {
  it('renders correctly with provided props', () => {
    const component = {
      args: {
        departure_date: '2024-10-20',
        price: '100',
        layovers: ['New York', 'Los Angeles'],
      },
      children: ['Child Component 1', 'Child Component 2'],
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <FlightMultiSegment
          component={component}
          render={child => <Text>{child}</Text>}
        />
      </ThemeContext.Provider>,
    );

    // Check if the departure date is rendered
    expect(getByText('2024-10-20')).toBeTruthy();

    // Check if the children are rendered correctly
    expect(getByText('Child Component 1')).toBeTruthy();
    expect(getByText('Child Component 2')).toBeTruthy();

    waitFor(() => {
      // Check if the layover text is rendered correctly
      expect(getByText('New York layover')).toBeTruthy();
      expect(getByText('Los Angeles layover')).toBeTruthy();
    });
  });

  it('renders without layovers', () => {
    const component = {
      args: {
        departure_date: '2024-10-20',
        price: '100',
        layovers: [],
      },
      children: ['Child Component 1'],
    };

    const {queryByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <FlightMultiSegment
          component={component}
          render={child => <Text>{child}</Text>}
        />
      </ThemeContext.Provider>,
    );

    // Check if the departure date is rendered
    expect(queryByText('2024-10-20')).toBeTruthy();

    // Check if the children are rendered correctly
    expect(queryByText('Child Component 1')).toBeTruthy();

    // Check that no layover text is rendered
    expect(queryByText('layover')).toBeNull();
  });
});
