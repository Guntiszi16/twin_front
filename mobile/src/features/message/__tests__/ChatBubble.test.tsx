import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {ChatBubble} from '../ChatBubble'; // Adjust the path to your ChatBubble component
import {ThemeContext} from '../../../providers'; // Adjust the path to ThemeContext
import layout from '../../../layout';
import useStyles from '../styleSheet'; // Mocked styles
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

// Mocking useStyles to return dummy styles
jest.mock('../styleSheet', () => jest.fn());

describe('ChatBubble Component', () => {
  const mockTheme = {
    colors: {
      primary: '#000',
    },
  };

  const mockStyles = {
    cb_wrapper: {padding: 10},
    cb_description: {margin: 5},
    cb_content: {padding: 5},
  };

  beforeEach(() => {
    // Mock the ThemeContext to return the mock theme
    useStyles.mockReturnValue(mockStyles);
  });

  it('renders correctly with default props', () => {
    const mockChildren = <Text>Test Message</Text>;

    const {toJSON} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChatBubble>{mockChildren}</ChatBubble>
      </ThemeContext.Provider>,
    );

    // Snapshot test to check rendered structure
    expect(toJSON()).toMatchSnapshot();
  });

  it('applies fullWidth styles when fullWidth prop is true', () => {
    const mockChildren = <Text>Test Message</Text>;

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChatBubble fullWidth>{mockChildren}</ChatBubble>
      </ThemeContext.Provider>,
    );

    const messageElement = getByText('Test Message');
    waitFor(() => {
      expect(messageElement.parent.props.style).toEqual(
        expect.objectContaining({flex: 1}),
      );
    });
  });
});
