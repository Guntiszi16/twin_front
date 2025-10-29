import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {PasswordInput} from '.'; // Adjust the import path as necessary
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

describe('PasswordInput', () => {
  const mockOnChange = jest.fn();
  const mockOnExtraClick = jest.fn();

  const mockComponent = {
    id: '1',
    placeholder: 'Enter password',
    backgroundColor: undefined,
    textColor: undefined,
  };

  it('renders correctly', () => {
    const {getByPlaceholderText} = renderWithContext(
      <PasswordInput
        data={{'1': ''}}
        component={mockComponent}
        onChange={mockOnChange}
      />,
    );

    waitFor(() => {
      const input = getByPlaceholderText(mockComponent.placeholder);
      expect(input).toBeTruthy();
    });
  });

  it('calls onChange when input value changes', () => {
    const {getByPlaceholderText} = renderWithContext(
      <PasswordInput
        data={{'1': ''}}
        component={mockComponent}
        onChange={mockOnChange}
      />,
    );

    waitFor(() => {
      const input = getByPlaceholderText(mockComponent.placeholder);
      fireEvent.changeText(input, 'newPassword');

      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, 'newPassword');
    });
  });

  it('toggles password visibility when the eye icon is pressed', () => {
    const {getByPlaceholderText, getByRole} = renderWithContext(
      <PasswordInput
        data={{'1': 'password'}}
        component={mockComponent}
        onChange={mockOnChange}
      />,
    );

    waitFor(() => {
      const input = getByPlaceholderText(mockComponent.placeholder);
      const eyeIcon = getByRole('button');

      // Initial state should be password type
      expect(input.props.type).toBe('password');

      // Press the eye icon to show password
      fireEvent.press(eyeIcon);
      expect(input.props.type).toBe('text'); // The type should change to text

      // Press the eye icon again to hide password
      fireEvent.press(eyeIcon);
      expect(input.props.type).toBe('password'); // The type should change back to password
    });
  });

  it('calls onExtraClick when extra info is clicked', () => {
    const {getByText} = renderWithContext(
      <PasswordInput
        data={{'1': ''}}
        component={mockComponent}
        onChange={mockOnChange}
        onExtraClick={mockOnExtraClick}
        extra="Extra Info"
      />,
    );

    waitFor(() => {
      const extraInfo = getByText('Extra Info');
      fireEvent.press(extraInfo);

      expect(mockOnExtraClick).toHaveBeenCalled();
    });
  });
});
