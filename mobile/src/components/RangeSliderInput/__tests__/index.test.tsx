import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {RangeSliderInput} from '..';
import {ThemeContext} from '../../../providers';
import '@ptomasroos/react-native-multi-slider'; // Mock slider library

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

// Mock the MultiSlider since it's not a native component
jest.mock('@ptomasroos/react-native-multi-slider', () => {
  return jest.fn(() => null);
});

const mockTheme = {
  colors: {
    textPrimary: '#000000',
    surface: '#f0f0f0',
    primary: '#007bff',
  },
};

const mockData = {
  'slider-id': [20, 80],
};

const mockComponent = {
  id: 'slider-id',
  min_val: 0,
  max_val: 100,
  step: 1,
};

describe('RangeSliderInput', () => {
  it('renders correctly with the provided props', () => {
    const onChange = jest.fn();

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <RangeSliderInput
          data={mockData}
          component={mockComponent}
          onChange={onChange}
        />
      </ThemeContext.Provider>,
    );

    // Check if minimum and maximum values are rendered
    expect(getByText('0')).toBeTruthy();
    expect(getByText('100')).toBeTruthy();
  });

  it('calls onChange with correct values when the slider changes', () => {
    const onChange = jest.fn();

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <RangeSliderInput
          data={mockData}
          component={mockComponent}
          onChange={onChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate slider value change
      fireEvent(getByText('80'), 'onValuesChangeFinish', [30, 70]);

      // Verify the onChange handler is called with updated values
      expect(onChange).toHaveBeenCalledWith(mockComponent, [30, 70]);
    });
  });

  it('does not allow values below min or above max', () => {
    const onChange = jest.fn();

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <RangeSliderInput
          data={mockData}
          component={mockComponent}
          onChange={onChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate slider value change to out-of-bound values
      fireEvent(getByText('80'), 'onValuesChangeFinish', [-10, 120]);

      // Ensure values are clamped within the min and max range
      expect(onChange).toHaveBeenCalledWith(mockComponent, [0, 100]);
    });
  });

  it('displays correct values on custom markers', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <RangeSliderInput
          data={mockData}
          component={mockComponent}
          onChange={jest.fn()}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if custom markers display correct values
      expect(getByText('20')).toBeTruthy();
      expect(getByText('80')).toBeTruthy();
    });
  });
});
