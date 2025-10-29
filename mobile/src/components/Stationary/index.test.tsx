import React from 'react';
import {fireEvent, render, waitFor} from '@testing-library/react-native';
import {Stationary} from '.';
import {ThemeContext} from '../../providers';
import {useAppContext} from '../../providers';
import {useExtraInfoTooltip} from '../../providers/ExtraInfoProvider';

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

jest.mock('../../features/message/UiComponent', () => ({
  UiComponent: () => <></>,
}));

jest.mock('../../components', () => ({
  ExtraInfo: () => <></>,
}));

jest.mock('../../assets/svg', () => ({
  ArrowUpSvg: () => <></>,
  CloseSvg: () => <></>,
}));

// Mock dependencies
jest.mock('../../providers/ExtraInfoProvider', () => ({
  useExtraInfoTooltip: jest.fn(),
}));

jest.mock('../../providers', () => ({
  useAppContext: jest.fn(),
}));

// Mock icons
const MockIcon = () => <></>;

// Mock component data
const componentMock = {
  header: 'Header content',
  content: 'Content description',
  action: 'SHOW',
  position: 'TOP_RIGHT',
  message_id: '12345',
};

const themeMock = {
  colors: {
    textPrimary: '#000',
  },
};

describe('Stationary', () => {
  beforeEach(() => {
    useAppContext.mockReturnValue({
      stationaryIsOpen: null,
      setStationaryIsOpen: jest.fn(),
    });

    useExtraInfoTooltip.mockReturnValue({
      extraInfo: null,
      closeExtraInfo: jest.fn(),
      offset: {x: 0, y: 0},
    });
  });

  it('renders correctly with header and content', () => {
    const {getByText} = render(
      <Stationary component={componentMock} icon={<MockIcon />} type="info" />,
    );

    waitFor(() => {
      // Check if the header content exists
      expect(getByText('Header content')).toBeTruthy();

      // Ensure content isn't rendered until expanded
      expect(() => getByText('Content description')).toThrow();
    });
  });

  it('opens modal on icon press', () => {
    const setStationaryIsOpen = jest.fn();
    useAppContext.mockReturnValue({
      stationaryIsOpen: null,
      setStationaryIsOpen,
    });

    const {getByTestId} = render(
      <Stationary component={componentMock} icon={<MockIcon />} type="info" />,
    );

    waitFor(() => {
      // Simulate pressing the icon
      fireEvent.press(getByTestId('press-icon'));

      // Verify the modal is set to open
      expect(setStationaryIsOpen).toHaveBeenCalledWith('info');
    });
  });

  it('closes modal on outside press', () => {
    const setStationaryIsOpen = jest.fn();
    const closeExtraInfo = jest.fn();

    useAppContext.mockReturnValue({
      stationaryIsOpen: 'info',
      setStationaryIsOpen,
    });

    useExtraInfoTooltip.mockReturnValue({
      extraInfo: null,
      closeExtraInfo,
      offset: {x: 0, y: 0},
    });

    const {getByTestId} = render(
      <Stationary component={componentMock} icon={<MockIcon />} type="info" />,
    );

    waitFor(() => {
      // Simulate pressing outside of the modal
      fireEvent.press(getByTestId('modal-overlay'));

      // Verify modal is closed and extra info is cleared
      expect(setStationaryIsOpen).toHaveBeenCalledWith(null);
      expect(closeExtraInfo).toHaveBeenCalled();
    });
  });
});
