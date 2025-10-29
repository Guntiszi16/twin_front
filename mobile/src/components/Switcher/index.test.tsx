import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import Switcher from '.'; // Adjust the path to your Switcher component
import {ThemeContext} from '../../providers'; // Ensure the correct path to your ThemeContext
import {View} from 'react-native';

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

describe('Switcher', () => {
  const mockSetActiveState = jest.fn();

  const renderComponent = (
    props = {},
    theme = {colors: {background: '#FFFFFF'}},
  ) => {
    return render(
      <ThemeContext.Provider value={{theme}}>
        <Switcher {...props} />
      </ThemeContext.Provider>,
    );
  };

  it('renders correctly with initial state', () => {
    const mockProps = {
      activeState: true,
      firstState: <View testID="first-state">First State</View>,
      secondState: <View testID="second-state">Second State</View>,
      setActiveState: mockSetActiveState,
    };

    const {getByTestId} = renderComponent(mockProps);

    expect(getByTestId('first-state')).toBeTruthy();
    expect(getByTestId('second-state')).toBeTruthy();
  });

  it('calls setActiveState on press', () => {
    const mockProps = {
      activeState: true,
      firstState: <View testID="first-state">First State</View>,
      secondState: <View testID="second-state">Second State</View>,
      setActiveState: mockSetActiveState,
    };

    const {getByTestId} = renderComponent(mockProps);

    waitFor(() => {
      const touchableElement = getByTestId('switcher-touchable'); // Assuming you add a testID for identification

      fireEvent.press(touchableElement);

      expect(mockSetActiveState).toHaveBeenCalledTimes(1);
      expect(mockSetActiveState).toHaveBeenCalledWith(false); // Toggling the activeState
    });
  });

  it('renders with activeState set to true and moves runner', () => {
    const mockProps = {
      activeState: true,
      firstState: <View testID="first-state">First State</View>,
      secondState: <View testID="second-state">Second State</View>,
      setActiveState: mockSetActiveState,
    };

    const {getByTestId} = renderComponent(mockProps);

    waitFor(() => {
      const runner = getByTestId('runner');

      expect(runner.props.style.transform[0].translateX).toBe(30); // Assuming the active state moves the runner by 30
    });
  });

  it('renders with activeState set to false and runner at initial position', () => {
    const mockProps = {
      activeState: false,
      firstState: <View testID="first-state">First State</View>,
      secondState: <View testID="second-state">Second State</View>,
      setActiveState: mockSetActiveState,
    };

    const {getByTestId} = renderComponent(mockProps);

    waitFor(() => {
      const runner = getByTestId('runner');

      expect(runner.props.style.transform[0].translateX).toBe(0); // The runner is in the initial position
    });
  });
});
