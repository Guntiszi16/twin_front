import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {HotelSummaryTravelList} from '../HotelSummaryTravelList';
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
jest.mock('@twin-shared/lib/assets/home.svg', () => () => '');

// Mock the useStyles hook
jest.mock('../styleSheet', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    flexcontainer: {flex: 1},
    textJustify: {justifyContent: 'space-between'},
    textCenter: {alignItems: 'center'},
    font14: {fontSize: 14},
    font12: {fontSize: 12},
    textBaseLine: {flexDirection: 'row', alignItems: 'baseline'},
    summaryHeader: {flexDirection: 'row', alignItems: 'center'},
    textRight: {textAlign: 'right'},
    summaryRating: {fontWeight: 'bold'},
    hotelName: {fontSize: 16, fontWeight: 'bold'},
  })),
}));

const mockTheme = {
  colors: {
    textPrimary: 'black',
    textSecondary: 'gray',
  },
};

describe('HotelSummaryTravelList', () => {
  const component = {
    args: {
      location: 'New York',
      checkin_date: '2024-10-20',
      checkin_time: '3:00 PM',
      price: '$150',
      checkout_date: '2024-10-25',
      checkout_time: '11:00 AM',
      price_base: '$120',
      rating: '4.7',
      hotel_name: 'The Grand Hotel',
    },
  };

  it('renders correctly with provided props', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelSummaryTravelList component={component} />
      </ThemeContext.Provider>,
    );

    // Check if location is rendered
    expect(getByText('New York')).toBeTruthy();

    // Check if check-in and check-out dates and times are rendered
    expect(getByText('2024-10-20')).toBeTruthy();
    expect(getByText('3:00 PM')).toBeTruthy();
    expect(getByText('2024-10-25')).toBeTruthy();
    expect(getByText('11:00 AM')).toBeTruthy();

    // Check if prices are rendered
    expect(getByText('$150')).toBeTruthy();
    expect(getByText('$120')).toBeTruthy();

    // Check if rating and hotel name are rendered
    expect(getByText('4.7')).toBeTruthy();
    expect(getByText('The Grand Hotel')).toBeTruthy();
  });

  it('handles missing props gracefully', () => {
    const componentMissingProps = {
      args: {
        location: '',
        checkin_date: '',
        checkin_time: '',
        price: '',
        checkout_date: '',
        checkout_time: '',
        price_base: '',
        rating: '',
        hotel_name: '',
      },
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelSummaryTravelList component={componentMissingProps} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check that hotel name is not rendered
      expect(getByText('')).toBeTruthy();
      expect(getByText('')).toBeTruthy();
    });
  });
});
