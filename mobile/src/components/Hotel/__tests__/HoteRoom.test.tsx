import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {HotelRoom} from '../HoteRoom';
import {ThemeContext} from '../../../providers';
import {useExtraInfoTooltip} from '../../../providers/ExtraInfoProvider';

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

// Mock the necessary modules and components
jest.mock('../styleSheet', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    flexRowWithGap: {flexDirection: 'row', gap: 10},
    photo: {width: 100, height: 100},
    hotelRoomView: {flex: 1},
    hotelRoomSubView: {flexDirection: 'column'},
    flex: {flex: 1},
    trunTextView: {marginVertical: 5},
    textView: {marginTop: 5},
    font14: {fontSize: 14},
    font12: {fontSize: 12},
    extraInfoModalOverlay: {backgroundColor: 'rgba(0,0,0,0.5)'},
    modalView: {backgroundColor: 'white', padding: 20},
    modalSubView: {flexDirection: 'row', justifyContent: 'space-between'},
    extraInfo: {padding: 10},
  })),
}));

jest.mock('../../../providers/ExtraInfoProvider', () => ({
  useExtraInfoTooltip: jest.fn(),
}));

jest.mock('../ExtraInfo');

const mockTheme = {
  colors: {
    textPrimary: 'black',
  },
};

describe('HotelRoom', () => {
  const component = {
    id: 'room1',
    args: {
      photo: 'http://example.com/photo.jpg',
      price: '$100',
      price_base: '$90',
      beds: ['King', 'Sofa Bed'],
      sleeps: '2',
      room_name: 'Deluxe Room',
      extra_info: {feature: 'Sea View'},
    },
  };

  beforeEach(() => {
    // Mock the return values for the tooltip context
    (useExtraInfoTooltip as jest.Mock).mockReturnValue({
      extraInfo: null,
      setExtraInfo: jest.fn(),
      closeExtraInfo: jest.fn(),
      stationaryIsOpen: false,
      offset: {x: 0, y: 0},
      id: '',
    });
  });

  it('renders correctly with provided props', () => {
    const {getByText, getByRole} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelRoom component={component} />
      </ThemeContext.Provider>,
    );

    // Check if the room name is rendered
    expect(getByText('Deluxe Room')).toBeTruthy();

    // Check if price and beds are rendered
    expect(getByText('$100')).toBeTruthy();
    expect(getByText('$90')).toBeTruthy();
    expect(getByText('King, Sofa Bed')).toBeTruthy();
    expect(getByText('2')).toBeTruthy();
  });

  it('opens extra info modal when info icon is pressed', () => {
    const setExtraInfoMock = jest.fn();

    // Mock the return value of useExtraInfoTooltip to include the setExtraInfo function
    (useExtraInfoTooltip as jest.Mock).mockReturnValue({
      extraInfo: null,
      setExtraInfo: setExtraInfoMock,
      closeExtraInfo: jest.fn(),
      stationaryIsOpen: false,
      offset: {x: 0, y: 0},
      id: 'room1',
    });

    const {getByRole} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelRoom component={component} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Find the info icon button and click it
      const infoIcon = getByRole('pressable');
      fireEvent.press(infoIcon);

      // Assert that setExtraInfo was called
      expect(setExtraInfoMock).toHaveBeenCalledWith({
        extra_info: component.args.extra_info,
        offset: expect.any(Object),
        id: component.comp_id,
      });
    });
  });

  it('displays the extra info modal when extraInfo is set', () => {
    const extraInfo = {feature: 'Sea View'};

    (useExtraInfoTooltip as jest.Mock).mockReturnValue({
      extraInfo,
      setExtraInfo: jest.fn(),
      closeExtraInfo: jest.fn(),
      stationaryIsOpen: false,
      offset: {x: 0, y: 0},
      id: 'room1',
    });

    const {getByText} = render(
      <ThemeContext.Provider value={mockTheme}>
        <HotelRoom component={component} />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the modal content is displayed
      expect(getByText('Sea View')).toBeTruthy(); // Assumes the ExtraInfo component displays extra_info as text
    });
  });
});
