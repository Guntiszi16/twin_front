import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {WithExtraWrap} from '../WithExtraWrap'; // Path to your WithExtraWrap component
import {ThemeContext} from '../../../providers'; // Path to ThemeContext provider
import {Text, TouchableOpacity, View} from 'react-native';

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

describe('WithExtraWrap', () => {
  const mockTheme = {
    colors: {
      primary: '#000000',
    },
  };

  const mockStyles = {
    container: {
      flex: 1,
      padding: 10,
    },
    subContainer: {
      flexDirection: 'row',
    },
    mgRight: {
      marginRight: 10,
    },
  };

  const mockUseStyles = jest.fn(() => mockStyles);
  jest.mock('../styleSheet', () => mockUseStyles);

  it('renders children correctly', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtraWrap extra={null} onClick={() => {}}>
          <View>
            <Text>Child Content</Text>
          </View>
        </WithExtraWrap>
      </ThemeContext.Provider>,
    );

    // Check if the child content is rendered
    expect(getByText('Child Content')).toBeTruthy();
  });

  it('renders extra content when provided', () => {
    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtraWrap extra={<Text>Extra Content</Text>} onClick={() => {}}>
          <View>
            <Text>Child Content</Text>
          </View>
        </WithExtraWrap>
      </ThemeContext.Provider>,
    );

    // Check if the extra content is rendered
    expect(getByText('Extra Content')).toBeTruthy();
  });

  it('does not render extra content when null', () => {
    const {queryByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtraWrap extra={null} onClick={() => {}}>
          <View>
            <Text>Child Content</Text>
          </View>
        </WithExtraWrap>
      </ThemeContext.Provider>,
    );

    // Check if the extra content is not rendered
    expect(queryByText('Extra Content')).toBeNull();
  });

  it('calls onClick when extra content is pressed', () => {
    const mockOnClick = jest.fn();

    const {getByText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtraWrap extra={<Text>Press Me</Text>} onClick={mockOnClick}>
          <View>
            <Text>Child Content</Text>
          </View>
        </WithExtraWrap>
      </ThemeContext.Provider>,
    );

    // Simulate pressing the extra content
    fireEvent.press(getByText('Press Me'));

    // Ensure the onClick function was called
    expect(mockOnClick).toHaveBeenCalled();
  });

  it('applies styles from theme correctly', () => {
    const {getByTestId} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <WithExtraWrap extra={null} onClick={() => {}}>
          <View>
            <Text>Child Content</Text>
          </View>
        </WithExtraWrap>
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      // Check if the container has the correct styles applied
      const container = getByTestId('container');
      expect(container.props.style).toMatchObject(mockStyles.container);
    });
  });
});
