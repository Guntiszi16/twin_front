import React from 'react';
import {render} from '@testing-library/react-native';
import {ChartPie} from '.'; // Adjust the import path as needed
import {ThemeContext} from '../../providers'; // Adjust the import path
import {Canvas, Circle} from '@shopify/react-native-skia';
import {PolarChart, Pie} from 'victory-native';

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

// Mock external dependencies
jest.mock('@shopify/react-native-skia', () => ({
  Canvas: jest.fn(({children}) => <>{children}</>),
  Circle: jest.fn(() => null),
  vec: jest.fn(),
}));

jest.mock('victory-native', () => ({
  PolarChart: jest.fn(({children}) => <>{children}</>),
  Pie: {
    Chart: jest.fn(({children}) => <>{children}</>),
    Slice: jest.fn(() => null),
    SliceAngularInset: jest.fn(() => null),
  },
}));

jest.mock('./styleSheet', () =>
  jest.fn(() => ({
    chartContainer: {padding: 10},
    chartTitle: {fontSize: 20, color: 'black'},
    pieContainer: {flexDirection: 'row'},
    legend: {flexDirection: 'column'},
    legendItemContainer: {flexDirection: 'row'},
    legendItemCanvas: {height: 10, width: 10},
  })),
);

describe('ChartPie', () => {
  const mockTheme = {
    colors: {primary: 'blue', textPrimary: 'black'},
    colorList: ['red', 'green', 'blue'],
  };

  const mockData = [
    {label: 'Slice 1', value: 30},
    {label: 'Slice 2', value: 70},
  ];

  const mockAllArgs = {
    title: 'Test Chart',
    data: mockData,
    ui_args: {
      mobile: {
        innerRadius: 50,
        startAngle: 0,
        circleSweepDegrees: 360,
        showLegend: false,
      },
    },
  };

  test('renders correctly with the provided data', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChartPie allargs={mockAllArgs} />
      </ThemeContext.Provider>,
    );

    // Check if title is rendered
    expect(getByText('Test Chart')).toBeTruthy();

    // Check if labels in the legend are rendered
    expect(getByText('Slice 1')).toBeTruthy();
    expect(getByText('Slice 2')).toBeTruthy();

    // Check if PolarChart and Pie components are rendered
    expect(PolarChart).toHaveBeenCalled();
    expect(Pie.Chart).toHaveBeenCalled();
  });

  test('applies correct colors from theme', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChartPie allargs={mockAllArgs} />
      </ThemeContext.Provider>,
    );

    // Ensure that the color from the theme is applied correctly
    expect(Canvas).toHaveBeenCalled();
    expect(Circle).toHaveBeenCalledWith(
      expect.objectContaining({
        color: 'red',
      }),
      {},
    );
  });

  test('renders without data', () => {
    const emptyArgs = {...mockAllArgs, data: []};

    const {queryByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChartPie allargs={emptyArgs} />
      </ThemeContext.Provider>,
    );

    // Check that no labels are rendered if there's no data
    expect(queryByText('Slice 1')).toBeNull();
    expect(queryByText('Slice 2')).toBeNull();
  });
});
