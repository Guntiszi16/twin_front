import React from 'react';
import {fireEvent, render, waitFor} from '@testing-library/react-native';
import {Picker} from '@ant-design/react-native';
import {TimeRangeInput} from '.';
import {ThemeContext} from '../../providers';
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

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => {
    bottom: 0;
  },
}));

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

// Mock moment for consistent time handling in tests
jest.mock('moment', () => {
  const originalMoment = jest.requireActual('moment');
  return date => originalMoment(date || '2023-10-01T00:00:00.000Z');
});

const themeMock = {
  colors: {
    textPrimary: '#000',
    textSecondary: '#999',
    background: '#fff',
  },
};

const componentMock = {
  comp_id: 'timeRange',
  format: 'HH:mm:ss',
  use12hours: false,
  textColor: '#000',
  backgroundColor: '#fff',
  placeholder: ['Start Time', 'End Time'],
};

const dataMock = {
  timeRange: ['14:00', '15:00'],
};

describe('TimeRangeInput', () => {
  const onChangeMock = jest.fn();

  it('renders correctly with default props', () => {
    const {getByText} = render(
      <TimeRangeInput
        data={dataMock}
        component={componentMock}
        onChange={onChangeMock}
      />,
    );

    waitFor(() => {
      // Placeholder should be rendered for both start and end times
      expect(getByText('Start Time')).toBeTruthy();
      expect(getByText('End Time')).toBeTruthy();
    });
  });

  it('formats and displays 24-hour time correctly', () => {
    const {getByDisplayValue} = render(
      <TimeRangeInput
        data={dataMock}
        component={componentMock}
        onChange={onChangeMock}
      />,
    );

    // Verify correct parsing and display of the 24-hour time range
    expect(getByDisplayValue('14:00')).toBeTruthy();
    expect(getByDisplayValue('15:00')).toBeTruthy();
  });

  it('handles 12-hour format correctly when use12hours is true', () => {
    const componentWith12Hour = {
      ...componentMock,
      use12hours: true,
      format: 'hh:mm A',
    };

    const dataWith12Hour = {
      timeRange: ['02:00 PM', '03:00 PM'],
    };

    const {getByDisplayValue} = render(
      <TimeRangeInput
        data={dataWith12Hour}
        component={componentWith12Hour}
        onChange={onChangeMock}
      />,
    );

    // Verify correct parsing and display of the 12-hour time range
    expect(getByDisplayValue('02:00 PM')).toBeTruthy();
    expect(getByDisplayValue('03:00 PM')).toBeTruthy();
  });

  it('calls onChange with the correct time when start time is changed', () => {
    const {getByTestId} = render(
      <TimeRangeInput
        data={dataMock}
        component={componentMock}
        onChange={onChangeMock}
      />,
    );

    waitFor(() => {
      // Simulate changing the start time in the picker
      fireEvent(getByTestId('picker'), 'onChange', ['16', '00']);

      // Check that the onChange function is called with the correct time range
      expect(onChangeMock).toHaveBeenCalledWith(componentMock, [
        '16:00',
        '15:00',
      ]);
    });
  });

  it('calls onChange with the correct time when end time is changed', () => {
    const {getByTestId} = render(
      <TimeRangeInput
        data={dataMock}
        component={componentMock}
        onChange={onChangeMock}
      />,
    );

    waitFor(() => {
      // Simulate changing the end time in the picker
      fireEvent(getByTestId('picker'), 'onChange', ['16', '00']);

      // Check that the onChange function is called with the correct time range
      expect(onChangeMock).toHaveBeenCalledWith(componentMock, [
        '14:00',
        '16:00',
      ]);
    });
  });

  it('validates that start time is earlier than or equal to end time', () => {
    const {getByTestId} = render(
      <TimeRangeInput
        data={dataMock}
        component={componentMock}
        onChange={onChangeMock}
      />,
    );

    waitFor(() => {
      // Simulate changing the end time to be earlier than the start time
      fireEvent(getByTestId('picker'), 'onChange', ['13', '00']);

      // Check that the onChange function resets the time range if end time is before start time
      expect(onChangeMock).toHaveBeenCalledWith(componentMock, [
        '14:00',
        '14:00',
      ]);
    });
  });

  it('resets the time when start time is later than the end time', () => {
    const {getByTestId} = render(
      <TimeRangeInput
        data={dataMock}
        component={componentMock}
        onChange={onChangeMock}
      />,
    );

    waitFor(() => {
      // Simulate changing the start time to be later than the end time
      fireEvent(getByTestId('picker'), 'onChange', ['16', '00']);

      // Check that the onChange function resets the time range if start time is after end time
      expect(onChangeMock).toHaveBeenCalledWith(componentMock, [
        '16:00',
        '16:00',
      ]);
    });
  });

  it('displays the correct placeholder text when no time is selected', () => {
    const emptyDataMock = {
      timeRange: ['', ''],
    };

    const {getByText} = render(
      <TimeRangeInput
        data={emptyDataMock}
        component={componentMock}
        onChange={onChangeMock}
      />,
    );

    waitFor(() => {
      // Check that the placeholder text is displayed when no time is selected
      expect(getByText('Start Time')).toBeTruthy();
      expect(getByText('End Time')).toBeTruthy();
    });
  });
});
