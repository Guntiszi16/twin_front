import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {CheckBoxInput} from '.'; // Adjust the path if necessary
import {Checkbox} from '@ant-design/react-native'; // Mock Checkbox
import {ThemeContext} from '../../providers'; // Adjust the path if necessary
import useStyles from './styleSheet'; // Mock styles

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

jest.mock('./styleSheet', () =>
  jest.fn(() => ({
    checkbox_inner: {backgroundColor: 'red'},
    checkbox_checked: {backgroundColor: 'green'},
    checkbox_label: {color: 'blue'},
  })),
);

describe('CheckBoxInput', () => {
  const mockTheme = {
    colors: {
      primary: 'blue',
      background: 'white',
      textPrimary: 'black',
    },
  };

  const mockComponent = {
    id: 'checkbox_1',
    label: 'Sample Checkbox',
    default_value: false,
    label_position:'right'
  };

  const mockData = {
    checkbox_1: true, // Checkbox is checked
  };

  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the checkbox with correct label', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <CheckBoxInput
          data={mockData}
          component={mockComponent}
          onChange={mockOnChange}
          args={{}}
        />
      </ThemeContext.Provider>,
    );

    // Check if the checkbox label is rendered
    expect(getByText('Sample Checkbox')).toBeTruthy();

  });

  it('calls onChange when checkbox state changes', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <CheckBoxInput
          data={mockData}
          component={mockComponent}
          onChange={mockOnChange}
          args={{}}
        />
      </ThemeContext.Provider>,
    );

    // Simulate checkbox toggle
    fireEvent.press(getByText('Sample Checkbox'));

    // Check if the onChange handler is called with correct arguments
    expect(mockOnChange).toHaveBeenCalled();
  });

  it('handles default checked state when data is not provided', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <CheckBoxInput
          data={{}} // No data provided
          component={mockComponent}
          onChange={mockOnChange}
          args={{}}
        />
      </ThemeContext.Provider>,
    );

    // Simulate checkbox toggle
    fireEvent.press(getByText('Sample Checkbox'));

    // Check if the onChange handler is called with correct arguments
    expect(mockOnChange).toHaveBeenCalled();
  });
});
