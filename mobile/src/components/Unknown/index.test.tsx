import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {Unknown} from '.'; // Adjust the path
import {ThemeContext} from '../../providers';
import {AppText} from '..'; // Mock the AppText component
import useStyles from './styleSheet';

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

// Mock the useStyles hook
jest.mock('./styleSheet', () =>
  jest.fn(() => ({
    container: {padding: 10},
  })),
);

// Mock AppText component
jest.mock('..', () => ({
  AppText: jest.fn(({children}) => <>{children}</>), // Renders children directly
}));

describe('Unknown', () => {
  const themeMock = {
    colors: {
      background: 'white',
      textPrimary: 'black',
    },
  };

  const componentMock = {
    id: 'test-component',
    name: 'Unknown Component',
    type: 'unknown',
  };

  const renderComponent = (props = {}) =>
    render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <Unknown component={componentMock} {...props} />
      </ThemeContext.Provider>,
    );

  it('renders correctly with the provided component prop', () => {
    const {getByText} = renderComponent();

    // Check that the component renders the JSON of the component prop inside AppText
    const expectedText = JSON.stringify(componentMock, null, 2);

    waitFor(() => {
      expect(getByText(expectedText)).toBeTruthy();

      // Ensure useStyles was called with the correct theme
      expect(useStyles).toHaveBeenCalledWith(themeMock);
    });
  });
});
