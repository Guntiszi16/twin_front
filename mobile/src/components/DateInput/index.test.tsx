import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {DateInput} from '../DateInput'; // Update the path according to your project structure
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

describe('DateInput', () => {
  const mockOnChange = jest.fn();

  const defaultProps = {
    data: {
      dateId: '2023-10-10',
    },
    component: {
      comp_id: 'dateId',
      placeholder: 'Select a date',
      textColor: '#000000',
      backgroundColor: '#ffffff',
      granularity: 'day',
      default_value: '2023-10-10',
    },
    onChange: mockOnChange,
  };

  it('renders correctly with initial date', () => {
    const {getByPlaceholderText, getByDisplayValue} = render(
      <DateInput {...defaultProps} />,
    );

    expect(getByPlaceholderText('Select a date')).toBeTruthy();
    expect(getByDisplayValue('2023-10-10')).toBeTruthy(); // Date in the input field
  });

  it('handles granularity for month correctly', () => {
    const newProps = {
      ...defaultProps,
      component: {
        ...defaultProps.component,
        granularity: 'month',
      },
    };
    const {getByDisplayValue} = render(<DateInput {...newProps} />);
    expect(getByDisplayValue('2023-10')).toBeTruthy();
  });

  it('handles granularity for year correctly', () => {
    const newProps = {
      ...defaultProps,
      component: {
        ...defaultProps.component,
        granularity: 'year',
      },
    };
    const {getByDisplayValue} = render(<DateInput {...newProps} />);
    expect(getByDisplayValue('2023')).toBeTruthy();
  });

  it('handles granularity for null correctly', () => {
    const newProps = {
      ...defaultProps,
      component: {
        ...defaultProps.component,
        granularity: null,
      },
    };
    const {getByDisplayValue} = render(<DateInput {...newProps} />);
    expect(getByDisplayValue('2023-10-10')).toBeTruthy();
  });
});
