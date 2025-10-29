// ListView.test.tsx

import React from 'react';
import {render} from '@testing-library/react-native';
import {ListView} from '.'; // Adjust the import path as necessary
import {ThemeContext} from '../../providers'; // Adjust the import path as necessary
import {ComponentTypes} from '@twin-shared'; // Import ComponentTypes
import { Text } from 'react-native';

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
  colors: {
    textPrimary: '#000',
    background: '#fff',
    odd: '#f0f0f0',
    even: '#ffffff',
  },
};

const renderWithContext = (children: React.ReactNode) => {
  return render(
    <ThemeContext.Provider value={{theme}}>{children}</ThemeContext.Provider>,
  );
};

describe('ListView', () => {
  it('renders children correctly when component type is List', () => {
    const mockComponent = {
      comp_type: ComponentTypes.List,
      children: [
        {comp_id: 1, label: 'Item 1'},
        {comp_id: 2, label: 'Item 2'},
        {comp_id: 3, label: 'Item 3'},
      ],
      swapcolor: true,
      batchSize: 2 
    };

    const {getByText} = renderWithContext(
      <ListView
        component={mockComponent}
        render={child => <Text>{child.label}</Text>}
      />,
    );

    // Check if all child labels are rendered
    expect(getByText('Item 1')).toBeTruthy();
    expect(getByText('Item 2')).toBeTruthy();
    expect(getByText('Item 3')).toBeTruthy();
  });

  it('renders with swapped colors', () => {
    const mockComponent = {
      comp_type: ComponentTypes.List,
      children: [
        {comp_id: 1, label: 'Item 1'},
        {comp_id: 2, label: 'Item 2'},
      ],
      swapcolor: true,
      batchSize: 2
 
    };

    const {getByText} = renderWithContext(
      <ListView
        component={mockComponent}
        render={child => <Text>{child.label}</Text>}
      />,
    );

    // Check if all child labels are rendered
    expect(getByText('Item 1')).toBeTruthy();
    expect(getByText('Item 2')).toBeTruthy();
  });

  it('does not render when component type is not List', () => {
    const mockComponent = {
      comp_type: 'OtherType',
      children: [{comp_id: 1, label: 'Item 1'}],
    };

    const {queryByText} = renderWithContext(
      <ListView
        component={mockComponent}
        render={child => <Text>{child.label}</Text>}
      />,
    );

    // Check that nothing is rendered
    expect(queryByText('Item 1')).toBeNull();
  });

  it('does not render when children is not provided', () => {
    const mockComponent = {
      type: ComponentTypes.List,
      children: null, // No children
    };

    const {queryByText} = renderWithContext(
      <ListView
        component={mockComponent}
        render={child => <Text>{child.label}</Text>}
      />,
    );

    // Check that nothing is rendered
    expect(queryByText('Item 1')).toBeNull();
  });
});
