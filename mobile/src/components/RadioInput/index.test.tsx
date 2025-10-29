import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {RadioInput} from '.';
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
  'radio-group': 'option1', // Default selected option
};

const themeMock = {
  colors: {
    textPrimary: '#000000',
  },
};

describe('RadioInput', () => {
  it('renders correctly with options', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <RadioInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Verify that both options are rendered
      expect(getByText('Option 1')).toBeTruthy();
      expect(getByText('Option 2')).toBeTruthy();
    });
  });

  it('applies correct background color to selected option', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <RadioInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check background color of selected option (Option 1)
      const option1 = getByText('Option 1').parent;
      expect(option1.props.style.backgroundColor).toBe('#e6e6e6'); // Selected bg color

      // Check background color of unselected option (Option 2)
      const option2 = getByText('Option 2').parent;
      expect(option2.props.style.backgroundColor).toBe('#fff'); // Unselected bg color
    });
  });

  it('calls onChange with the correct value when an option is selected', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <RadioInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Press the second option (Option 2)
      const option2 = getByText('Option 2');
      fireEvent.press(option2);

      // Ensure onChange is called with the correct arguments
      expect(mockOnChange).toHaveBeenCalledWith(componentMock, 'option2');
    });
  });
});
