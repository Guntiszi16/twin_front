// Message.test.js

import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {ThemeContext} from '../../../providers';
import {Message} from '../Message';
import {IMessage} from '@twin-shared'; // Adjust the import if necessary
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

// Mock the components used in the Message component
jest.mock('../../../components/AppText', () => ({
  AppText: ({children}) => <>{children}</>,
}));

jest.mock('../ChatBubble', () => ({
  ChatBubble: ({children}) => <>{children}</>,
}));

jest.mock('../UiComponent', () => ({
  UiComponent: () => 'ui-component',
}));

jest.mock('../styleSheet', () => () => ({}));

describe('Message Component', () => {
  const mockTheme = {
    theme: {
      name: 'light',
      colors: {
        primary: '#123456',
        background: '#ffffff',
        tertiary: '#654321',
      },
      isDark: false,
    },
  }; // Adjust this based on your theme structure
  const renderMessage = message => {
    return render(
      <ThemeContext.Provider value={mockTheme}>
        <Message message={message} />
      </ThemeContext.Provider>,
    );
  };

  it('renders a text message correctly', () => {
    const message = {
      type: 'text',
      payload: 'Hello, World!',
      sender: 'user',
    };

    const {getByText} = renderMessage(message);

    waitFor(() => {
      expect(getByText('Hello, World!')).toBeTruthy();
    });
  });

  it('renders a UI component message correctly', () => {
    const message = {
      type: 'ui_component',
      payload: null,
      sender: 'user',
    };

    const {getByText} = renderMessage(message);

    waitFor(() => {
      expect(getByText('ui-component')).toBeTruthy();
    });
  });

  it('does not render anything if payload is empty', () => {
    const message = {
      type: 'text',
      payload: '',
      sender: 'user',
    };

    const {toJSON} = renderMessage(message);

    expect(toJSON()).toBeNull();
  });

  it('renders nothing if message is null or undefined', () => {
    const {toJSON} = renderMessage({});

    expect(toJSON()).toBeNull();
  });
});
