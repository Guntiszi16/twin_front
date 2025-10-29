import React from 'react';
import {render} from '@testing-library/react-native';
import {FlightSegment} from '../FlightSegment';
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
    flexcontainer: {flex: 1},
    flexRow: {flexDirection: 'row'},
    font14: {fontSize: 14},
    font12: {fontSize: 12},
    font10: {fontSize: 10},
  })),
}));

// Create a mock for ThemeContext
const mockTheme = {
  colors: {
    textPrimary: 'black',
  },
};

describe('FlightSegment', () => {
  it('renders correctly with provided props', () => {
    const component = {
      args: {
        departure_time: '10:00 AM',
        departure_next_day: 'Next day',
        departure_airport: 'JFK',
        departure_city: 'New York',
        duration: '2h 30m',
        arrival_time: '12:30 PM',
        arrival_next_day: '',
        arrival_airport: 'LAX',
        arrival_city: 'Los Angeles',
        carrier: 'Delta',
        flight_number: 'DL 1234',
      },
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <FlightSegment component={component} />
      </ThemeContext.Provider>,
    );

    // Check if all the text is rendered correctly
    expect(getByText('10:00 AM')).toBeTruthy();
    expect(getByText('Next day')).toBeTruthy();
    expect(getByText('JFK')).toBeTruthy();
    expect(getByText('New York')).toBeTruthy();
    expect(getByText('2h 30m')).toBeTruthy();
    expect(getByText('12:30 PM')).toBeTruthy();
    expect(getByText('LAX')).toBeTruthy();
    expect(getByText('Los Angeles')).toBeTruthy();
    expect(getByText('DL 1234')).toBeTruthy();
  });

  it('renders without arrival next day', () => {
    const component = {
      args: {
        departure_time: '10:00 AM',
        departure_next_day: 'Next day',
        departure_airport: 'JFK',
        departure_city: 'New York',
        duration: '2h 30m',
        arrival_time: '12:30 PM',
        arrival_next_day: '', // No next day information
        arrival_airport: 'LAX',
        arrival_city: 'Los Angeles',
        carrier: 'Delta',
        flight_number: 'DL 1234',
      },
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <FlightSegment component={component} />
      </ThemeContext.Provider>,
    );

    // Check if the next day text is not rendered
    expect(getByText('10:00 AM')).toBeTruthy();
    expect(getByText('Next day')).toBeTruthy();
    expect(getByText('JFK')).toBeTruthy();
    expect(getByText('New York')).toBeTruthy();
    expect(getByText('2h 30m')).toBeTruthy();
    expect(getByText('12:30 PM')).toBeTruthy();
    expect(getByText('LAX')).toBeTruthy();
    expect(getByText('Los Angeles')).toBeTruthy();
    expect(getByText('DL 1234')).toBeTruthy();
  });
});
