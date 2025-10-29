import React from 'react';
import { render } from '@testing-library/react-native';
import { Label } from '.'; // Adjust the path as necessary
import { ThemeContext } from '../../providers'; // Assuming ThemeContext is exported from this path
import { ComponentTypes } from '@twin-shared';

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
    setVolume: jest.Mock<any, any, any>;
    setNumberOfLoops: jest.Mock<any, any, any>;
    play: jest.Mock<any, any, any>;
    stop: jest.Mock<any, any, any>;
    static setCategory: jest.Mock<any, any, any>;
    constructor(path, type, callback) { }
  }

  SoundMock.prototype.setVolume = jest.fn();
  SoundMock.prototype.setNumberOfLoops = jest.fn();
  SoundMock.prototype.play = jest.fn();
  SoundMock.prototype.stop = jest.fn();

  SoundMock.setCategory = jest.fn();

  return SoundMock;
});

// Mock the useStyles function and ThemeContext
jest.mock('./styleSheet', () =>
  jest.fn(() => ({
    text: { color: 'black' },
    fontStyle1: { fontStyle: 'italic' },
    fontStyle2: { fontStyle: 'normal' },
  })),
);


const MockThemeProvider = ({ children }: { children: React.ReactNode }) => (
  <ThemeContext.Provider
    value={{
      theme: { colors: { textPrimary: "#000" } },
      fontScale: 1,
      allowFontScaling: true,
    }}
  >
    {children}
  </ThemeContext.Provider>
);

describe('Label', () => {
  const mockTheme = { theme: { colors: { primary: '#000' } } };

  const renderLabel = (componentProps: { [key: string]: any }) => {
    return render(
      <MockThemeProvider>
        <Label component={componentProps} />
      </MockThemeProvider>,
    );
  };

  test('renders correctly', () => {
    const componentProps = {
      comp_type: ComponentTypes.Label,
      text: 'Test Label',
      fontSize: 16,
      fontStyle: 'normal',
    };

    const result = renderLabel(componentProps).toJSON();
    expect(result).toMatchSnapshot();
  });

  it('renders correctly when component type is Label', () => {
    const componentProps = {
      comp_type: ComponentTypes.Label,
      text: 'Test Label',
      fontSize: 16,
      fontStyle: 'normal',
    };

    const { getByText } = renderLabel(componentProps);
    const textElement = getByText('Test Label');

    expect(textElement).toBeTruthy();
    expect(textElement.props.style).toEqual({
      color: 'black',
      fontStyle: 'normal',
      fontSize: 16,
    });
  });

  it('returns an empty component if the type is not Label', () => {
    const componentProps = {
      comp_type: 'NotLabel',
      text: 'Should not render',
    };

    const { queryByText } = renderLabel(componentProps);
    expect(queryByText('Should not render')).toBeNull();
  });

  it('applies bold style when fontStyle is bold', () => {
    const componentProps = {
      comp_type: ComponentTypes.Label,
      text: 'Bold Text',
      fontSize: 18,
      fontStyle: 'bold',
    };

    const { getByText } = renderLabel(componentProps);
    const textElement = getByText('Bold Text');
    expect(textElement.props.style).toEqual({
      color: 'black',
      fontWeight: 600,
      fontSize: 18,
    });
  });

  it('applies italic style when fontStyle is italic', () => {
    const componentProps = {
      comp_type: ComponentTypes.Label,
      text: 'Italic Text',
      fontSize: 18,
      fontStyle: 'italic',
    };

    const { getByText } = renderLabel(componentProps);
    const textElement = getByText('Italic Text');

    expect(textElement.props.style).toEqual({
      color: 'black',
      fontStyle: 'italic',
      fontSize: 18,
    });
  });

  it('applies custom ui_args styles if provided', () => {
    const componentProps = {
      comp_type: ComponentTypes.Label,
      text: 'Custom Style Text',
      fontSize: 16,
      fontStyle: 'normal',
      ui_args: { color: 'red', padding: 10 },
    };

    const { getByText } = renderLabel(componentProps);
    const textElement = getByText('Custom Style Text');

    expect(textElement.props.style).toEqual({
      color: 'red',
      padding: 10,
      fontStyle: 'normal',
      fontSize: 16,
    });
  });
});
