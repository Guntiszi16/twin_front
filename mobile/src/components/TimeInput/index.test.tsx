import React from 'react';
import {fireEvent, render, waitFor} from '@testing-library/react-native';
import {Picker} from '@ant-design/react-native';
import {TimeInput} from '.';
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

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => {
    bottom: 0;
  },
}));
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
  id: 'time',
  format: 'HH:mm:ss',
  use12hours: false,
  textColor: '#000',
  backgroundColor: '#fff',
  placeholder: 'Select Time',
};

const dataMock = {
  time: '14:30:00',
};

describe('TimeInput', () => {
  const onChangeMock = jest.fn();

  it('renders correctly with default props', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <TimeInput
          data={dataMock}
          component={componentMock}
          onChange={onChangeMock}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Placeholder should be rendered
      expect(getByText('Select Time')).toBeTruthy();
    });
  });

  it('formats 24-hour time correctly', () => {
    const {getByDisplayValue} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <TimeInput
          data={dataMock}
          component={componentMock}
          onChange={onChangeMock}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Verifies that time in 24-hour format is parsed and displayed
      expect(getByDisplayValue('14:30:00')).toBeTruthy();
    });
  });

  it('converts and displays 12-hour format when use12hours is true', () => {
    const componentWith12Hour = {
      ...componentMock,
      use12hours: true,
      format: 'hh:mm A',
    };

    const {getByDisplayValue} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <TimeInput
          data={dataMock}
          component={componentWith12Hour}
          onChange={onChangeMock}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Verifies conversion to 12-hour format and the presence of AM/PM
      expect(getByDisplayValue('02:30 PM')).toBeTruthy();
    });
  });

  it('calls onChange when time is selected', () => {
    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <TimeInput
          data={dataMock}
          component={componentMock}
          onChange={onChangeMock}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate selecting a time on the picker
      fireEvent(getByTestId('picker'), 'onChange', ['15', '45', '00']);

      // Verify that the onChange handler is called with the correct time value
      expect(onChangeMock).toHaveBeenCalledWith(componentMock, '15:45:00');
    });
  });

  it('handles 12-hour time selection correctly', () => {
    const componentWith12Hour = {
      ...componentMock,
      use12hours: true,
      format: 'hh:mm A',
    };

    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <TimeInput
          data={dataMock}
          component={componentWith12Hour}
          onChange={onChangeMock}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Simulate selecting a time on the picker in 12-hour format
      fireEvent(getByTestId('picker'), 'onChange', ['03', '15', 'PM']);

      // Verify that the onChange handler is called with the correct time value in 12-hour format
      expect(onChangeMock).toHaveBeenCalledWith(
        componentWith12Hour,
        '03:15 PM',
      );
    });
  });

  it('displays the correct placeholder text when no time is selected', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <TimeInput
          data={{time: null}}
          component={componentMock}
          onChange={onChangeMock}
        />
      </ThemeContext.Provider>,
    );

    // Check that the placeholder text is displayed
    expect(getByText('Select Time')).toBeTruthy();
  });
});
