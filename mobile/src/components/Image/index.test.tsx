import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {Image} from '.';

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

jest.mock('../AppText', () => ({
    AppText: (props: any) => <>{props.label}</>,
}));

describe('Image', () => {
  const mockComponent = {
    id: 'image1',
    label: 'Sample Image',
    src: 'http://example.com/sample.jpg',
    ui_args: {
      mobile: {style: {width: 100, height: 100}},
    },
  };

  const mockArgs = {
    resizeMode: 'contain',
  };

  const mockOnChange = jest.fn();

  it('renders correctly with provided component and args', () => {
    const {getByText, getByRole} = render(
      <Image
        component={mockComponent}
        args={mockArgs}
        data={null}
        onChange={mockOnChange}
      />,
    );

    waitFor(() => {
      // Check if the label (AppText) is rendered
      expect(getByText('Sample Image')).toBeTruthy();

      // Check if the image is rendered with correct src
      const image = getByRole('image');
      expect(image.props.source.uri).toBe(mockComponent.src);

      // Check if the image is rendered with correct style and args
      expect(image.props.resizeMode).toBe('contain');
      expect(image.props.style).toEqual({width: 100, height: 100});
    });
  });
});
