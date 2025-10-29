import React from 'react';
import {render} from '@testing-library/react-native';
import {ChartBar} from '.';
import {ThemeContext} from '../../providers';
import {CartesianChart, Bar} from 'victory-native';
import {useFont} from '@shopify/react-native-skia';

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

jest.mock('../../assets/inter-medium.ttf', () => ({
  inter: jest.fn(() => null),
}));

// Mock dependencies
jest.mock('@shopify/react-native-skia', () => ({
  useFont: jest.fn(() => 'mockedFont'),
}));

jest.mock('victory-native', () => ({
  CartesianChart: jest.fn(({children}) => (
    <>{children({points: {y: [10, 20, 30]}, chartBounds: {}})}</>
  )),
  Bar: jest.fn(() => null),
}));

// Mock theme provider
const mockTheme = {
  colors: {
    primary: '#ff0000',
    textPrimary: '#000000',
  },
};

describe('ChartBar', () => {
  const mockProps = {
    allargs: {
      title: 'Test Bar Chart Title',
      data: [
        {x: 1, y: 10},
        {x: 2, y: 20},
        {x: 3, y: 30},
      ],
      x_label: 'X Axis Label',
      y_label: 'Y Axis Label',
      ui_args: {
        mobile: {
          axisOptions: {
            fontSize: 12,
            padding: {top: 10, bottom: 10, left: 10, right: 10},
            domainPadding: {top: 20, bottom: 20, left: 20, right: 20},
            domain: {x: [0, 4], y: [0, 40]},
          },
          color: '#00ff00',
          labels: {fontSize: 10, color: '#0000ff'},
        },
      },
    },
  };

  it('renders correctly with provided props', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChartBar {...mockProps} />
      </ThemeContext.Provider>,
    );

    // Checking if title and labels are rendered
    expect(getByText('Test Bar Chart Title')).toBeTruthy();
    expect(getByText('X Axis Label')).toBeTruthy();
    expect(getByText('Y Axis Label')).toBeTruthy();
  });

  it('renders CartesianChart and Bar with correct props', () => {
    render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChartBar {...mockProps} />
      </ThemeContext.Provider>,
    );

    // Check if CartesianChart is called with the correct props
    expect(CartesianChart).toHaveBeenCalled();

    // Check if Bar is rendered correctly with correct props
    expect(Bar).toHaveBeenCalledWith(
      expect.objectContaining({
        points: [10, 20, 30],
        barCount: 3,
        chartBounds: {},
        color: '#00ff00',
        labels: expect.objectContaining({
          fontSize: 10,
          color: '#0000ff',
          font: 'mockedFont',
        }),
      }),
      {},
    );
  });
});
