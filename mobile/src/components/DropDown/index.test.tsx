import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {Dropdown} from '.';
import {ThemeContext} from '../../providers';
import {View, Text} from 'react-native';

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

// Mock SVG components
jest.mock('../../assets/svg/arrow-up');
jest.mock('../../assets/svg/arrow-down');

describe('Dropdown', () => {
  const renderMock = jest.fn((item: any) => (
    <View>
      <Text>{item.label}</Text>
    </View>
  ));

  const mockComponent = {
    header: {label: 'Dropdown Header'},
    content: {children: [{label: 'Dropdown Content'}]},
  };

  const mockTheme = {
    colors: {
      textPrimary: '#000',
    },
  };

  const renderDropdown = () =>
    render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Dropdown component={mockComponent} render={renderMock} />
      </ThemeContext.Provider>,
    );

  test('renders the dropdown header correctly', () => {
    const {getByText} = renderDropdown();
    waitFor(() => {
      expect(getByText('Dropdown Header')).toBeTruthy();
      expect(getByText('ArrowDownIcon')).toBeTruthy(); // Expect down arrow to be rendered initially
    });
  });

  test('expands and shows content when clicked', () => {
    const {getByText, queryByText} = renderDropdown();

    waitFor(() => {
      // Initially, the content is not rendered
      expect(queryByText('Dropdown Content')).toBeNull();

      // Simulate pressing the dropdown
      fireEvent.press(getByText('Dropdown Header'));

      // Now the content should be visible
      expect(getByText('Dropdown Content')).toBeTruthy();
    });
  });

  test('collapses content when clicked again', () => {
    const {getByText, queryByText} = renderDropdown();

    waitFor(() => {
      // Simulate pressing the dropdown to expand it
      fireEvent.press(getByText('Dropdown Header'));
      expect(getByText('Dropdown Content')).toBeTruthy();

      // Simulate pressing again to collapse it
      fireEvent.press(getByText('Dropdown Header'));

      // Now the content should not be visible
      expect(queryByText('Dropdown Content')).toBeNull();
    });
  });
});
