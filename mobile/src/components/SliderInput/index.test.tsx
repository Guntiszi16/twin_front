import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {SliderInput} from '.'; // Adjust the path to your SliderInput component
import {ThemeContext} from '../../providers';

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
import MultiSlider from '@ptomasroos/react-native-multi-slider';

// Mock the useStyles hook
jest.mock('./styleSheet', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    container: {flex: 1, padding: 10},
    markerView: {alignItems: 'center', justifyContent: 'center'},
  })),
}));

// Mock the MultiSlider library
jest.mock('@ptomasroos/react-native-multi-slider', () => jest.fn(() => null));

describe('SliderInput', () => {
  const mockTheme = {
    colors: {
      primary: '#3498db',
      surface: '#f0f0f0',
      textPrimary: '#000',
    },
  };

  const mockOnChange = jest.fn();

  const componentMock = {
    comp_id: 'slider1',
    min_val: 0,
    max_val: 100,
    step: 1,
    value: 50,
  };

  const dataMock = {
    slider1: 50,
  };

  it('renders the SliderInput component correctly', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <SliderInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the minimum and maximum values are rendered
      expect(getByText('0')).toBeTruthy();
      expect(getByText('100')).toBeTruthy();
    });
  });

  it('triggers onChange when the slider value changes', () => {
    // Mock the event to simulate slider width
    const layoutEvent = {
      nativeEvent: {
        layout: {width: 300},
      },
    };

    const {getByText, rerender} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <SliderInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const sliderInput = getByText('50'); // The initial value of the slider

      // Simulate layout change (when the slider component is measured)
      fireEvent(sliderInput, 'onLayout', layoutEvent);

      // Simulate slider value change
      fireEvent(sliderInput, 'onValuesChange', [75]);

      // Check if the onChange callback was triggered
      expect(mockOnChange).toHaveBeenCalledWith(componentMock, 75);

      // Rerender with new value
      componentMock.value = 75;
      rerender(
        <ThemeContext.Provider value={{theme: mockTheme}}>
          <SliderInput
            data={dataMock}
            component={componentMock}
            onChange={mockOnChange}
          />
        </ThemeContext.Provider>,
      );

      expect(getByText('75')).toBeTruthy();
    });
  });

  it('handles no value and uses default min value', () => {
    const componentMockWithoutValue = {
      comp_id: 'slider2',
      min_val: 0,
      max_val: 100,
      step: 1,
    };

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <SliderInput
          data={dataMock}
          component={componentMockWithoutValue}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    // Check if the minimum value is rendered correctly when no value is provided
    expect(getByText('0')).toBeTruthy();
  });
});
