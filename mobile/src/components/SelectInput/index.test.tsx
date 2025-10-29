import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {SelectInput} from '.';
import {ThemeContext} from '../../providers';
import {Button} from '@ant-design/react-native';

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

// Mocking the useStyles hook
jest.mock('./styleSheet', () =>
  jest.fn(() => ({
    button: {backgroundColor: '#fff'},
    icon: {},
    item: {},
    dropdown: {},
    overlay: {},
    pressableView: {},
    pressableButton: {},
    pressableText: {},
    touchableView: {},
    buttonText: {},
  })),
);

describe('SelectInput', () => {
  const mockData = {
    1: {label: 'Item 1', value: '1'},
    2: {label: 'Item 2', value: '2'},
  };

  const mockComponent = {
    id: 'test',
    options: [
      {label: 'Item 1', value: '1'},
      {label: 'Item 2', value: '2'},
    ],
    placeholder: 'Select an item',
  };

  const mockOnChange = jest.fn();

  const renderComponent = (allowMultiSelect = false) => {
    return render(
      <ThemeContext.Provider
        value={{
          theme: {
            colors: {
              textPrimary: '#000',
              background: '#fff',
              textSecondary: '#aaa',
            },
          },
        }}>
        <SelectInput
          data={mockData}
          component={mockComponent}
          allowMultiSelect={allowMultiSelect}
          onChange={mockOnChange}
        />
      </ThemeContext.Provider>,
    );
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should render correctly in single select mode', () => {
    const {getByText} = renderComponent(false);
    waitFor(() => {
      expect(getByText('Select an item')).toBeTruthy();
    });
  });

  test('should open dropdown when pressed', () => {
    const {getByText} = renderComponent(false);

    // Wait for dropdown to appear
    waitFor(() => {
      fireEvent.press(getByText('Select an item'));

      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 2')).toBeTruthy();
    });
  });

  test('should select an item in single select mode', () => {
    const {getByText} = renderComponent(false);

    waitFor(() => {
      fireEvent.press(getByText('Select an item'));
      fireEvent.press(getByText('Item 1'));

      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, ['1']);
      expect(getByText('Item 1')).toBeTruthy(); // Verify selected item is displayed
    });
  });

  test('should render correctly in multi-select mode', () => {
    const {getByText} = renderComponent(true);
    expect(getByText('Select an item')).toBeTruthy();
  });

  test('should open dropdown when pressed in multi-select mode', async () => {
    const {getByText} = renderComponent(true);
    fireEvent.press(getByText('Select an item'));

    waitFor(() => {
      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 2')).toBeTruthy();
    });
  });

  test('should select multiple items in multi-select mode', () => {
    const {getByText} = renderComponent(true);
    fireEvent.press(getByText('Select an item'));

    waitFor(() => {
      fireEvent.press(getByText('Item 1'));

      fireEvent.press(getByText('Item 2'));

      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, ['1', '2']);
      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 2')).toBeTruthy();
    });
  });
});
