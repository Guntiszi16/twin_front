import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {FlightSummaryTravelList} from '../FlightSummaryTravelList';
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

jest.mock('@twin-shared/lib/assets/flight.svg', () => () => '');

// Mock the useStyles hook
jest.mock('../styleSheet', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    flexcontainer: {flex: 1},
    justifyContent: {justifyContent: 'space-between'},
    flexRowWithGap: {flexDirection: 'row', gap: 5},
    flexRow: {flexDirection: 'row'},
    font14: {fontSize: 14},
    font12: {fontSize: 12},
    textAlign: {textAlign: 'center'},
    icon: {marginHorizontal: 5},
  })),
}));

// Create a mock for ThemeContext
const mockTheme = {
  colors: {
    textPrimary: 'black',
    textSecondary: 'gray',
  },
};

describe('FlightSummaryTravelList', () => {
  it('renders correctly with provided props', () => {
    const component = {
      args: {
        departure_airport: 'JFK',
        arrival_airport: 'LAX',
        departure_date: '2024-10-19',
        price: '$299',
        departure_time: '10:00 AM',
        arrival_time: '1:00 PM',
        next_day: 'Next day',
        number_of_stops: 'Non-stop',
      },
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <FlightSummaryTravelList component={component} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if all the text is rendered correctly
      expect(getByText('JFK')).toBeTruthy();
      expect(getByText('LAX')).toBeTruthy();
      expect(getByText('2024-10-19')).toBeTruthy();
      expect(getByText('10:00 AM')).toBeTruthy();
      expect(getByText('1:00 PM')).toBeTruthy();
      expect(getByText('Next day')).toBeTruthy();
      expect(getByText('$299')).toBeTruthy();
      expect(getByText('Non-stop')).toBeTruthy();
    });
  });

  it('renders correctly without next day information', () => {
    const component = {
      args: {
        departure_airport: 'JFK',
        arrival_airport: 'LAX',
        departure_date: '2024-10-19',
        price: '$299',
        departure_time: '10:00 AM',
        arrival_time: '1:00 PM',
        next_day: '', // No next day information
        number_of_stops: 'Non-stop',
      },
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <FlightSummaryTravelList component={component} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the text is rendered correctly without next day
      expect(getByText('JFK')).toBeTruthy();
      expect(getByText('LAX')).toBeTruthy();
      expect(getByText('2024-10-19')).toBeTruthy();
      expect(getByText('10:00 AM')).toBeTruthy();
      expect(getByText('1:00 PM')).toBeTruthy();
      expect(getByText('$299')).toBeTruthy();
      expect(getByText('Non-stop')).toBeTruthy();
    });
  });
});
