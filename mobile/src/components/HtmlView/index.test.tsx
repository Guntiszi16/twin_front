import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {HtmlView} from '.'; // Adjust the import path as needed
import AutoHeightWebView from 'react-native-autoheight-webview';
import styles from './styleSheet';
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

// Mocking AutoHeightWebView
jest.mock('react-native-autoheight-webview', () => jest.fn(() => null));

// Mocking the styles
jest.mock('./styleSheet', () => ({
  webViewStyle: {height: 100},
}));

describe('HtmlView', () => {
  const mockHtmlContent = '<p>This is a test HTML content.</p>';
  const mockViewId = 'unique-key';

  const renderWithTheme = (isDarkTheme: boolean) => {
    return render(
      <ThemeContext.Provider value={{theme: {isDark: isDarkTheme}}}>
        <HtmlView htmlContent={mockHtmlContent} viewId={mockViewId} />
      </ThemeContext.Provider>,
    );
  };

  test('renders correctly with the provided HTML content in light theme', () => {
    renderWithTheme(false);
    waitFor(() => {

      expect(AutoHeightWebView).toHaveBeenCalledWith(
        {
          nestedScrollEnabled: false,
          originWhitelist: ['*'],
          scrollEnabled: false,
          source: { html: mockHtmlContent },
          style: { height: 100 },
        },
        {},
      );
    });
  });

  test('renders correctly with modified HTML content in dark theme', () => {
    const mockDarkHtmlContent =
      '<p style="color: #fff">This is a test HTML content.</p>';

    renderWithTheme(true);
    waitFor(() => {

    expect(AutoHeightWebView).toHaveBeenCalledWith(
      {
        nestedScrollEnabled: false,
        originWhitelist: ['*'],
        scrollEnabled: false,
        source: {html: mockDarkHtmlContent},
        style: {height: 100},
      },
      {},
    );
  });

  });

  test('renders with the correct viewId', () => {
    const {getByTestId} = renderWithTheme(false);

    waitFor(() => {
      expect(AutoHeightWebView).toHaveBeenCalledWith(
        expect.objectContaining({
          key: mockViewId,
        }),
        {},
      );
    });
  });

  test('applies the correct styles', () => {
    renderWithTheme(false);
    waitFor(() => {
      expect(AutoHeightWebView).toHaveBeenCalledWith(
        expect.objectContaining({
          style: styles.webViewStyle,
        }),
        {},
      );
    });
  });
});
