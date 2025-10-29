// NumberInput.test.tsx

import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {NumberInput} from '.'; // Adjust the import path as necessary
import {ThemeContext} from '../../providers'; // Adjust the import path as necessary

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

// Mocking the ThemeContext Provider
const theme = {
  colors: {
    textPrimary: '#000',
    background: '#fff',
  },
};

const renderWithContext = (children: React.ReactNode) => {
  return render(
    <ThemeContext.Provider value={{theme}}>{children}</ThemeContext.Provider>,
  );
};

describe('NumberInput', () => {
  const mockOnChange = jest.fn();

  const mockComponent = {
    id: '1',
    validation_rules: {
      min: 0,
      max: 10,
    },
    step: 1,
  };

  it('renders YourStepper with correct props', () => {
    const {getByTestId} = renderWithContext(
      <NumberInput
        data={{'1': 5}}
        component={mockComponent}
        onChange={mockOnChange}
      />,
    );

    waitFor(() => {
      const stepper = getByTestId('your-stepper'); // Add testID in YourStepper for testing
      expect(stepper).toBeTruthy();
      expect(stepper.props.min).toBe(mockComponent.validation_rules.min);
      expect(stepper.props.max).toBe(mockComponent.validation_rules.max);
      expect(stepper.props.defaultValue).toBe(5);
      expect(stepper.props.step).toBe(mockComponent.step);
    });
  });

  it('calls onChange prop when value changes', () => {
    const {getByTestId} = renderWithContext(
      <NumberInput
        data={{'1': 5}}
        component={mockComponent}
        onChange={mockOnChange}
      />,
    );

    waitFor(() => {
      const stepper = getByTestId('your-stepper'); // Replace with actual test ID
      fireEvent.press(stepper, {target: {value: 7}});

      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, 7);
    });
  });

  it('handles undefined default value', () => {
    const {getByTestId} = renderWithContext(
      <NumberInput
        data={{}}
        component={mockComponent}
        onChange={mockOnChange}
      />,
    );

    waitFor(() => {
      const stepper = getByTestId('your-stepper'); // Replace with actual test ID
      expect(stepper.props.defaultValue).toBeUndefined();
    });
  });
});
