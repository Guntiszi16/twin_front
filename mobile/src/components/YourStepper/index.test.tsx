import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {YourStepper} from '.'; // Adjust the path
import {ThemeContext} from '../../providers'; // Mock ThemeContext if required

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

describe('YourStepper', () => {
  const mockOnChange = jest.fn(); // Mock the onChange handler

  const themeMock = {
    colors: {
      textPrimary: 'black',
      background: 'white',
      disabledText: 'gray',
    },
  };

  const componentMock = {
    placeholder: 'Enter value',
    textColor: 'black',
    backgroundColor: 'white',
  };

  const defaultProps = {
    component: componentMock,
    min: 0,
    max: 10,
    step: 1,
    defaultValue: 5,
    onChange: mockOnChange,
  };

  const renderComponent = (props = {}) =>
    render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <YourStepper data={undefined} args={undefined} {...defaultProps} {...props} />
      </ThemeContext.Provider>,
    );

  it('renders the component with initial value', () => {
    const {getByPlaceholderText, getByText} = renderComponent();

    // Check initial value
    const input = getByPlaceholderText('Enter value');
    expect(input.props.value).toBe('5');

    waitFor(() => {
      // Check that "+" and "-" buttons are rendered
      expect(getByText('+')).toBeTruthy();
      expect(getByText('-')).toBeTruthy();
    });
  });

  it('increments the value when "+" button is pressed', () => {
    const {getByText} = renderComponent();

    waitFor(() => {
      // Simulate "+" button press
      fireEvent.press(getByText('+'));

      // Check if the value is updated to 6
      expect(mockOnChange).toHaveBeenCalledWith(6);
    });
  });

  it('decrements the value when "-" button is pressed', () => {
    const {getByText} = renderComponent();

    waitFor(() => {
      // Simulate "-" button press
      fireEvent.press(getByText('-'));

      // Check if the value is updated to 4
      expect(mockOnChange).toHaveBeenCalledWith(4);
    });
  });

  it('prevents incrementing above the max value', () => {
    const {getByText} = renderComponent({defaultValue: 10});

    waitFor(() => {
      // Simulate "+" button press
      fireEvent.press(getByText('+'));

      // Check if the value stays at max value
      expect(mockOnChange).toHaveBeenCalledWith(10); // No change, stays at 10
    });
  });

  it('prevents decrementing below the min value', () => {
    const {getByText} = renderComponent({defaultValue: 0});

    waitFor(() => {
      // Simulate "-" button press
      fireEvent.press(getByText('-'));

      // Check if the value stays at min value
      expect(mockOnChange).toHaveBeenCalledWith(0); // No change, stays at 0
    });
  });

  it('handles user typing in the TextInput', () => {
    const {getByPlaceholderText} = renderComponent();

    waitFor(() => {
      // Simulate user typing in the TextInput
      const input = getByPlaceholderText('Enter value');
      fireEvent.changeText(input, '7');

      // Check if onChange was called with the new value
      expect(mockOnChange).toHaveBeenCalledWith(7);
    });
  });
});
