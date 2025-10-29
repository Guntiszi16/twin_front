import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {useDispatch, useSelector} from 'react-redux';
import Orientation from 'react-native-orientation-locker';
import ChatView from './ChatView';
import {ThemeContext} from '../../providers';
import {
  setFullScreenActive,
  setAIAgentTyping,
} from '../../features/message/messageSlice';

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

// Mocking react-redux hooks
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

// Mocking Orientation locker
jest.mock('react-native-orientation-locker', () => ({
  lockToPortrait: jest.fn(),
}));

jest.mock('../../features', () => ({
  CartList: () => 'CartList',
  ChatBox: () => 'ChatBox',
  MessageList: () => 'MessageList',
}));

// Mock the NotificationList component from the specified path
jest.mock('../../features/notification', () => ({
  NotificationList: () => 'NotificationList'
}));

jest.mock('../../components', () => ({
  ServerState: () => 'ServerState',
}));

jest.mock('./styleSheet', () => () => ({
  container: {flex: 1},
  typingIndicator: {height: 20, backgroundColor: 'gray'},
}));

// Mocking ThemeContext
const mockTheme = {
  colors: {
    primary: '#fff',
  },
};
const mockUseContext = jest
  .spyOn(React, 'useContext')
  .mockImplementation(() => mockTheme);

// Mocking necessary dispatch functions
const mockDispatch = jest.fn();
useDispatch.mockReturnValue(mockDispatch);

describe('ChatView', () => {
  beforeEach(() => {
    // Clear mock calls before each test
    jest.clearAllMocks();
  });

  it('renders the ChatView component correctly', () => {
    useSelector.mockImplementation(selectorFn =>
      selectorFn({
        message: {
          aiAgentIsTyping: false,
          fullScreenActive: false,
        },
      }),
    );

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChatView />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      expect(getByText('CartList')).toBeTruthy();
      expect(getByText('MessageList')).toBeTruthy();
      expect(getByText('ChatBox')).toBeTruthy();
      expect(Orientation.lockToPortrait).toHaveBeenCalled();
    });
  });

  it('dispatches the setAIAgentTyping and setFullScreenActive actions on mount', () => {
    useSelector.mockImplementation(selectorFn =>
      selectorFn({
        message: {
          aiAgentIsTyping: false,
          fullScreenActive: false,
        },
      }),
    );

    render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChatView />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(setAIAgentTyping(false));
      expect(mockDispatch).toHaveBeenCalledWith(setFullScreenActive(false));
    });
  });

  it('shows typing indicator when aiAgentIsTyping is true', () => {
    useSelector.mockImplementation(selectorFn =>
      selectorFn({
        message: {
          aiAgentIsTyping: true,
          fullScreenActive: false,
        },
      }),
    );

    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChatView />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      expect(getByTestId('typing-indicator')).toBeTruthy();
    });
  });

  it('changes StatusBar background color based on fullScreenActive', () => {
    useSelector.mockImplementation(selectorFn =>
      selectorFn({
        message: {
          aiAgentIsTyping: false,
          fullScreenActive: true,
        },
      }),
    );

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <ChatView />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const statusBar = getByText('StatusBar');
      expect(statusBar.props.backgroundColor).toBe('black');
    });
  });
});
