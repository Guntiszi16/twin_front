import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {SwitchInput} from '.'; // Update with your file path
import {ThemeContext} from '../../providers'; // Update with your file path
import {UIManager, Animated} from 'react-native';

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

// Mock the platform and UIManager for Android
jest.mock('react-native/Libraries/Utilities/Platform', () => ({
  OS: 'android',
}));

// Mock UIManager for Android
if (UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental = jest.fn();
}

// Mock the Animated.timing function
jest.spyOn(Animated, 'timing').mockImplementation(() => ({
  start: jest.fn(),
}));

// Mock useStyles
jest.mock('./styleSheet', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    switchText: {fontSize: 14, paddingHorizontal: 5},
    button: {padding: 3},
  })),
}));
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  RN.Platform.select = (obj: { android?: any; ios?: any; default?: any }) => obj.android || obj.default || obj.ios;
  return RN;
});

describe('SwitchInput', () => {
  const mockTheme = {
    colors: {
      background: '#fff',
      textPrimary: '#000',
    },
  };

  const mockOnChange = jest.fn();

  const componentMock = {
    id: 'switch1',
    backgroundColor: '#ccc',
  };

  const dataMock = {
    switch1: true,
  };

  it('renders the switch correctly and toggles', () => {
    const {getByTestId, rerender} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <SwitchInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
          disabled={false}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const switchElement = getByTestId('switch-toggle');

      // Simulate pressing the switch
      fireEvent.press(switchElement);

      // Ensure the switch state changes
      expect(mockOnChange).toHaveBeenCalledWith(componentMock, true);

      // Re-render with different data
      dataMock.switch1 = false;
      rerender(
        <ThemeContext.Provider value={{theme: mockTheme}}>
          <SwitchInput
            data={dataMock}
            component={componentMock}
            onChange={mockOnChange}
            disabled={false}
          />
        </ThemeContext.Provider>,
      );

      // Simulate pressing the switch again
      fireEvent.press(switchElement);
      expect(mockOnChange).toHaveBeenCalledWith(componentMock, false);
    });
  });

  it('does not toggle when disabled', () => {
    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <SwitchInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
          disabled={true}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const switchElement = getByTestId('switch-toggle');

      // Simulate pressing the switch
      fireEvent.press(switchElement);

      // Ensure onChange is not called when disabled
      expect(mockOnChange).not.toHaveBeenCalled();
    });
  });

  it('animates correctly on toggle', () => {
    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <SwitchInput
          data={dataMock}
          component={componentMock}
          onChange={mockOnChange}
          disabled={false}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const switchElement = getByTestId('switch-toggle');

      // Simulate pressing the switch
      fireEvent.press(switchElement);

      // Ensure the Animated.timing is called correctly
      expect(Animated.timing).toHaveBeenCalled();
    });
  });
});
