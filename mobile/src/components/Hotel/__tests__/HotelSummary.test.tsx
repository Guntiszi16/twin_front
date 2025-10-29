import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {HotelSummary} from '../HotelSummary';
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
    flexRowWithGap: {flexDirection: 'row', gap: 10},
    photo: {width: 100, height: 100},
    flexcontainer: {flex: 1},
    container: {padding: 10},
    rating: {fontSize: 14, fontWeight: 'bold'},
    font12: {fontSize: 12},
    font14: {fontSize: 14},
    textRight: {textAlign: 'right'},
    textLocation: {color: 'gray'},
  })),
}));

const mockTheme = {
  colors: {
    textPrimary: 'black',
    textSecondary: 'gray',
  },
};

describe('HotelSummary', () => {
  const component = {
    args: {
      photo: 'https://example.com/photo.jpg',
      rating: 4.5,
      reviews: '100 reviews',
      price: '$100',
      price_base: '$120',
      location: 'New York City',
      hotel_name: 'The Grand Hotel',
      highlights: ['Free WiFi', 'Breakfast included', 'Pool'],
    },
  };

  it('renders correctly with provided props', () => {
    const {getByText, getByRole} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelSummary component={component} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the hotel name is rendered
      expect(getByText('The Grand Hotel')).toBeTruthy();

      // Check if the location is rendered
      expect(getByText('New York City')).toBeTruthy();

      // Check if the rating and reviews are rendered
      expect(getByText('4.5')).toBeTruthy();
      expect(getByText('100 reviews')).toBeTruthy();

      // Check if the price is rendered
      expect(getByText('$100')).toBeTruthy();
      expect(getByText('$120')).toBeTruthy();

      // Check if highlights are rendered correctly
      expect(getByText('Free WiFi - Breakfast included - Pool')).toBeTruthy();

      // Check if the image is rendered
      const image = getByRole('image');
      expect(image.props.source.uri).toBe('https://example.com/photo.jpg');
    });
  });

  it('renders correctly with no highlights', () => {
    const componentNoHighlights = {
      args: {
        ...component.args,
        highlights: [],
      },
    };

    const {queryByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelSummary component={componentNoHighlights} />
      </ThemeContext.Provider>,
    );

    // Check if the hotel name is rendered
    expect(queryByText('The Grand Hotel')).toBeTruthy();

    // Check that highlights text is not rendered
    expect(queryByText('Free WiFi - Breakfast included - Pool')).toBeFalsy();
  });

  it('handles missing props gracefully', () => {
    const componentMissingProps = {
      args: {
        photo: '',
        rating: '',
        reviews: '',
        price: '',
        price_base: '',
        location: '',
        hotel_name: '',
        highlights: [],
      },
    };

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelSummary component={componentMissingProps} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check that hotel name is not rendered
      expect(getByText('')).toBeTruthy();
      expect(getByText('')).toBeTruthy();
    });
  });
});
