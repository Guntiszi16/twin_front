import React from 'react';
import {render} from '@testing-library/react-native';
import {ChartScatter} from '.'; // Adjust path if needed
import {CartesianChart, Scatter} from 'victory-native'; // Mock Victory components
import {ThemeContext} from '../../providers'; // Adjust path if needed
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

// Mocking external dependencies
jest.mock('victory-native', () => ({
  CartesianChart: jest.fn(({children}) =>
    children({points: {y: []}, chartBounds: {}}),
  ),
  Scatter: jest.fn(() => null),
}));

jest.mock('@shopify/react-native-skia', () => ({
  useFont: jest.fn(),
}));

describe('ChartScatter', () => {
  const mockTheme = {
    colors: {
      primary: 'blue',
      background: 'white',
      textPrimary: 'black',
    },
  };

  const mockAllargs = {
    title: 'Scatter Chart Title',
    x_label: 'X Axis Label',
    y_label: 'Y Axis Label',
    ui_args: {
      mobile: {
        axisOptions: {
          fontSize: 14,
        },
        color: 'red',
        shape: 'circle',
        opacity: 0.8,
        domainPadding: 20,
      },
    },
    data: [
      {x: 1, y: 2},
      {x: 2, y: 3},
    ],
  };

  beforeEach(() => {
    // Mock the theme context and font hook
    jest.spyOn(React, 'useContext').mockImplementation(() => mockTheme);
    (useFont as jest.Mock).mockReturnValue('MockedFont');
  });

  it('renders the chart with title and axis labels', () => {
    const {getByText} = render(<ChartScatter allargs={mockAllargs} />);

    // Check if title and labels are rendered
    expect(getByText('Scatter Chart Title')).toBeTruthy();
    expect(getByText('X Axis Label')).toBeTruthy();
    expect(getByText('Y Axis Label')).toBeTruthy();
  });

  it('renders the CartesianChart and Scatter with the correct props', () => {
    render(<ChartScatter allargs={mockAllargs} />);

    // Verify that CartesianChart is called with the correct props
    expect(CartesianChart).toHaveBeenCalledWith(
      expect.objectContaining({
        xKey: 'x',
        padding: mockAllargs.ui_args.mobile.padding,
        yKeys: ['y'],
        domainPadding: 20,
        domain: mockAllargs.ui_args.mobile.domain,
        axisOptions: {
          font: 'MockedFont',
          ...mockAllargs.ui_args.mobile.axisOptions,
        },
        data: mockAllargs.data,
      }),
      {},
    );

    // Verify that Scatter is called with the correct props
    expect(Scatter).toHaveBeenCalledWith(
      expect.objectContaining({
        points: [],
        animate: {type: 'spring'},
        color: 'red',
        shape: 'circle',
        opacity: 0.8,
      }),
      {},
    );
  });
});
