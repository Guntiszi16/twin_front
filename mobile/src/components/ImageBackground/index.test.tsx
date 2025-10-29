// ImageBackground.test.tsx

import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {ImageBackground} from '.'; // Adjust the import path as necessary
import {ThemeContext} from '../../providers'; // Adjust the import path as necessary
import {Text} from 'react-native';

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
  backgroundImage: {
    mobile: 'https://example.com/image.jpg',
  },
};

const renderWithContext = (children: React.ReactNode) => {
  return render(
    <ThemeContext.Provider value={{theme}}>{children}</ThemeContext.Provider>,
  );
};

describe('ImageBackground', () => {
  it('renders correctly with children', () => {
    const {getByText} = renderWithContext(
      <ImageBackground>
        <Text>Child Text</Text>
      </ImageBackground>,
    );

    waitFor(() => {
      // Check if the child text is rendered
      expect(getByText('Child Text')).toBeTruthy();
    });
  });

  it('renders the background image', () => {
    const {getByTestId} = renderWithContext(<ImageBackground />);

    waitFor(() => {
      // Check if the Image component has the correct source
      const image = getByTestId('background-image');
      expect(image.props.source).toEqual({uri: theme.backgroundImage.mobile});
    });
  });

  it('renders correctly without children', () => {
    const {toJSON} = renderWithContext(<ImageBackground />);
    expect(toJSON()).toMatchSnapshot(); // Take a snapshot for future reference
  });
});
