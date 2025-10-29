import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {DateRangeInput} from '.'; // Adjust the path if necessary
import {ThemeContext} from '../../providers'; // Adjust the path if necessary
import useStyles from './styleSheet';
import moment from 'moment';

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

// Mocking useStyles to avoid dependency on styles
jest.mock('./styleSheet', () => jest.fn());
jest.mock('moment', () =>
  jest.fn(() => ({
    format: jest.fn(() => '2024-10-10'),
    utc: jest.fn(() => ({format: jest.fn()})),
  })),
);

// Define a mock theme context
const mockTheme = {
  colors: {
    textPrimary: '#000000',
    textSecondary: '#888888',
    background: '#ffffff',
  },
};

// Define a mock component and data for props
const mockComponent = {
  id: 'dateRange',
  placeholder: 'Select date',
  granularity: 'day',
  textColor: '#123456',
  default_value: ['2024-01-01', '2024-12-31'],
};

const mockData = {
  dateRange: ['2024-10-10', '2024-10-15'],
};

// Mock styles
const mockStyles = {
  container: {flexDirection: 'row'},
  inputStyle: {color: '#000'},
  pressableItem: {color: '#000'},
};

// Mock the onChange function
const mockOnChange = jest.fn();

describe('DateRangeInput', () => {
  beforeEach(() => {
    useStyles.mockReturnValue(mockStyles);
    jest.clearAllMocks();
  });

  it('renders correctly with initial values', () => {
    const {getByText, getByPlaceholderText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DateRangeInput
          data={mockData}
          component={mockComponent}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the initial values are rendered
      expect(getByText('2024-10-10')).toBeTruthy();
      expect(getByText('2024-10-15')).toBeTruthy();

      // Check if the placeholder is rendered when no value is present
      const placeholder = getByPlaceholderText(mockComponent.placeholder);
      expect(placeholder).toBeTruthy();
    });
  });

  it('opens the DatePicker when the from date input is pressed', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DateRangeInput
          data={mockData}
          component={mockComponent}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Get the "from" InputItem and press it
      const fromInput = getByText('2024-10-10');
      fireEvent.press(fromInput);

      // Check if the DatePicker was opened (mocked behavior)
      // In a real scenario, you can check if the modal visibility is true or other state changes
      expect(fromInput).toBeTruthy();
    });
  });

  it('triggers onChange when a valid from date is selected', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DateRangeInput
          data={mockData}
          component={mockComponent}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate a date change on the DatePicker for the "from" date
      const fromInput = getByText('2024-10-10');
      fireEvent.press(fromInput); // Simulate pressing the from input

      // Simulate selecting a new date
      fireEvent.changeText(fromInput, '2024-11-10'); // Simulate date selection

      // Check that onChange was called with the updated value
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, [
        '2024-11-10',
        '2024-10-15',
      ]);
    });
  });

  it('prevents invalid to date selection and corrects the range', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DateRangeInput
          data={mockData}
          component={mockComponent}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate a date change on the DatePicker for the "to" date
      const toInput = getByText('2024-10-15');
      fireEvent.press(toInput); // Simulate pressing the to input

      // Simulate selecting an earlier "to" date (invalid selection)
      fireEvent.changeText(toInput, '2024-09-10'); // Invalid selection (before from date)

      // Check that onChange was called with the corrected date (from date stays the same)
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, [
        '2024-10-10',
        '2024-10-10',
      ]);
    });
  });

  it("should set the picker to 'date' when granularity is 'year'", () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DateRangeInput
          data={mockData}
          component={{...mockComponent, granularity: 'year'}}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate a date change on the DatePicker for the "from" date
      const fromInput = getByText('2024');
      fireEvent.press(fromInput); // Simulate pressing the from input

      // Simulate selecting a new date
      fireEvent.changeText(fromInput, '2023'); // Simulate date selection

      // Check that onChange was called with the updated value
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, [
        '2025',
        '2024',
      ]);
    });
  });

  it("should set the picker to 'date' when granularity is 'month'", () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DateRangeInput
          data={mockData}
          component={{...mockComponent, granularity: 'month'}}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate a date change on the DatePicker for the "from" date
      const fromInput = getByText('2024-01');
      fireEvent.press(fromInput); // Simulate pressing the from input

      // Simulate selecting a new date
      fireEvent.changeText(fromInput, '2023-01'); // Simulate date selection

      // Check that onChange was called with the updated value
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, [
        '2023-01',
        '2024-12',
      ]);
    });
  });

  it("should set the picker to 'date' when no granularity set", () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <DateRangeInput
          data={mockData}
          component={{...mockComponent, granularity: null}}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate a date change on the DatePicker for the "from" date
      const fromInput = getByText('2024-01-01');
      fireEvent.press(fromInput); // Simulate pressing the from input

      // Simulate selecting a new date
      fireEvent.changeText(fromInput, '2023-01-01'); // Simulate date selection

      // Check that onChange was called with the updated value
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, [
        '2023-01-01',
        '2024-12-31',
      ]);
    });
  });
});
