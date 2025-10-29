import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {YourCart} from '.'; // Adjust the path
import {ThemeContext} from '../../providers'; // Mock the ThemeContext
import {StationaryType} from '@twin-shared';
import {Stationary} from '../Stationary';
import {ShoppingCartSvg} from '../../assets/svg';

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

jest.mock('../../assets/svg', () => ({
  ShoppingCartSvg: jest.fn(() => null),
}));

jest.mock('../Stationary', () => ({
  Stationary: jest.fn(() => null),
}));

describe('YourCart', () => {
  const themeMock = {
    colors: {
      secondary: 'green',
    },
  };

  const componentMock = {
    id: 'test-component',
    label: 'Test Cart',
  };

  const renderComponent = (props = {}) =>
    render(
      <ThemeContext.Provider value={{theme: themeMock}}>
        <YourCart
          component={componentMock}
          type={StationaryType.UL} // Assuming it's of type UL or any valid type
          {...props}
        />
      </ThemeContext.Provider>,
    );
    
  it('renders an empty component when component is not provided', () => {
    const {toJSON} = renderComponent({component: {}});

    // The component should render nothing when `component` is empty
    expect(toJSON()).toBeNull();
  });

  it('renders the `ShoppingCartSvg` icon with correct dimensions and color', () => {
    renderComponent();

    waitFor(() => {
      // Ensure that the ShoppingCartSvg icon is called with the correct props
      expect(ShoppingCartSvg).toHaveBeenCalledWith(
        expect.objectContaining({
          fill: 'white',
          width: '40px',
          height: '40px',
        }),
        {},
      );
    });
  });
});
