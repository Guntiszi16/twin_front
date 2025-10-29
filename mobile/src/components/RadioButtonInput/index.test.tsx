import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {RadioButtonInput} from '.';
import {ThemeContext} from '../../providers';
import {Text, View} from 'react-native';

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

jest.mock('../AppText', () => ({
  AppText: (props: any) => <>{props.label}</>,
}));

const mockOnChange = jest.fn();

const componentMock = {
  id: 'radio-group',
  options: [
    {label: 'Option 1', value: 'option1'},
    {label: 'Option 2', value: 'option2'},
  ],
};

const dataMock = {
  'radio-group': 'option1', // The first option is selected by default
};

const themeMock = {
  colors: {
    background: '#ffffff',
    textPrimary: '#000000',
  },
};

describe('RadioButtonInput', () => {
  it('renders correctly with given options', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <RadioButtonInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if both options are rendered
      expect(getByText('Option 1')).toBeTruthy();
      expect(getByText('Option 2')).toBeTruthy();
    });
  });

  it('applies the correct style to the selected option', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <RadioButtonInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check that Option 1 is selected (ghost style)
      const option1 = getByText('Option 1');
      expect(option1.props.style.opacity).toBe(1); // Full opacity

      // Check that Option 2 is not selected
      const option2 = getByText('Option 2');
      expect(option2.props.style.opacity).toBe(0.5); // Half opacity
    });
  });

  it('calls onChange with correct value when a button is pressed', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <RadioButtonInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Press the second option (Option 2)
      const option2Button = getByText('Option 2');
      fireEvent.press(option2Button);

      // Check if the mockOnChange function is called with the correct value
      expect(mockOnChange).toHaveBeenCalledWith(componentMock, 'option2');
    });
  });
});
