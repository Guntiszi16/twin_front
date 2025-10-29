import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {FileInput} from '.';
import {ThemeContext} from '../../providers';
import DocumentPicker from 'react-native-document-picker';
import RNFetchBlob from 'rn-fetch-blob';

// Mock clipboard module
jest.mock('@react-native-clipboard/clipboard', () => ({
  getImage: jest.fn(),
  setString: jest.fn(),
  getString: jest.fn(),
}));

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

// Mock DocumentPicker and RNFetchBlob
jest.mock('react-native-document-picker', () => ({
  pick: jest.fn(),
  types: {
    allFiles: 'allFiles',
  },
  isCancel: jest.fn(),
}));

jest.mock('rn-fetch-blob', () => ({
  fs: {
    readFile: jest.fn(),
  },
}));

jest.mock('../../assets/svg/delete', () => ({
  DeleteSvg: () => <></>, // Mock DeleteSvg as an empty element
}));

jest.mock('@ant-design/icons-react-native', () => ({
  IconOutline: () => <></>, // Mock IconOutline as an empty element
}));

describe('FileInput Component', () => {
  const mockTheme = {
    colors: {
      textPrimary: '#000',
      primary: '#FFF',
      success: 'green',
      error: 'red',
    },
  };

  const mockComponent = {
    comp_id: 'fileInput',
    textColor: '#000',
  };

  const mockData = {
    fileInput: [],
  };

  const onChangeMock = jest.fn();

  const renderFileInput = () =>
    render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <FileInput
          data={mockData}
          component={mockComponent}
          onChange={onChangeMock}
          args={{}}
        />
      </ThemeContext.Provider>,
    );

  test('renders upload button correctly', () => {
    const {getByText} = renderFileInput();
    waitFor(() => {
      expect(getByText('Upload')).toBeTruthy(); // Assuming "Upload" text is displayed for the button
    });
  });

  test('calls DocumentPicker when upload button is pressed', () => {
    const {getByText} = renderFileInput();

    // Simulate document picking
    DocumentPicker.pick.mockResolvedValueOnce([
      {
        name: 'testFile.pdf',
        uri: 'file://testFile.pdf',
        type: 'application/pdf',
        size: 1000,
      },
    ]);

    RNFetchBlob.fs.readFile.mockResolvedValueOnce('mockBase64Data');

    waitFor(() => {
      fireEvent.press(getByText('Upload'));
      expect(DocumentPicker.pick).toHaveBeenCalled();
      expect(onChangeMock).toHaveBeenCalledWith(
        mockComponent,
        expect.any(Array),
      );
    });
  });

  test('displays picked files', async () => {
    mockData.fileInput = [
      {
        uri: 'file://testFile.pdf',
        metadata: {
          name: 'testFile.pdf',
          success: true,
          uid: 'randomId',
        },
      },
    ];

    const {getByText} = renderFileInput();

    expect(getByText('testFile.pdf')).toBeTruthy(); // The uploaded file name should be displayed
  });

  test('removes file when delete icon is pressed', () => {
    mockData.fileInput = [
      {
        uri: 'file://testFile.pdf',
        metadata: {
          name: 'testFile.pdf',
          success: true,
          uid: 'randomId',
        },
      },
    ];

    const {getByTestId} = renderFileInput();

    waitFor(() => {
      fireEvent.press(getByTestId('delete-icon-randomId')); // Assuming testID for the delete icon
      expect(onChangeMock).toHaveBeenCalledWith(mockComponent, []);
    });
  });
});