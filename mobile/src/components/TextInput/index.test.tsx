import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {ThemeContext} from '../../providers'; // Ensure the path is correct
import {TextInput} from '.'; // Adjust the path
import {InputItem} from '@ant-design/react-native';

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

describe('TextInput', () => {
  const renderComponent = (
    props = {},
    theme = {colors: {textPrimary: 'black', background: 'white'}},
  ) => {
    console.log('AAAAprops '+JSON.stringify(props));

    return render(
      <ThemeContext.Provider value={{theme}}>
        <TextInput {...props} />
      </ThemeContext.Provider>,
    );
  };

  it('renders the input with correct value and placeholder', async() => {
    const mockProps = {
      data: {'input-id': 'Test Value'},
      component: {comp_id: 'input-id', placeholder: 'Enter text'},
      onChange: jest.fn(),
    };
    const {getByDisplayValue} = renderComponent(mockProps);

    const inputElement = getByDisplayValue('Test Value');
    expect(inputElement.props.value).toBe('Test Value');
  });

  it('calls onChange handler when the text changes', () => {
    const mockOnChange = jest.fn();
    const mockProps = {
      data: {'input-id': ''},
      component: {comp_id: 'input-id', placeholder: 'Enter text'},
      onChange: mockOnChange,
    };

    const {getByPlaceholderText} = renderComponent(mockProps);

    waitFor(() => {
      const inputElement = getByPlaceholderText('Enter text');
      fireEvent.changeText(inputElement, 'New Value');

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith(
        mockProps.component,
        'New Value',
      );
    });
  });

  it('applies correct styles from the theme and component props', () => {
    const theme = {colors: {textPrimary: 'blue', background: 'yellow'}};
    const mockProps = {
      data: {'input-id': 'Test'},
      component: {comp_id: 'input-id', placeholder: 'Enter text', textColor: 'red'},
      onChange: jest.fn(),
    };

    const {getByDisplayValue} = renderComponent(mockProps, theme);

    const inputElement = getByDisplayValue('Test');
    expect(inputElement.props.style.flat()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ fontSize: 17 }),
        expect.objectContaining({ color: 'red' })
      ])
    );
  });

  it('renders numeric keyboard type based on the type prop', () => {
    const mockProps = {
      data: {'input-id': 'Test'},
      component: {
        comp_id: 'input-id',
        placeholder: 'Enter text',
        ui_args: {mobile: {type: 'number'}},
      },
      onChange: jest.fn(),
    };
    const theme = {colors: {textPrimary: 'blue', background: 'yellow'}};


    const {getByDisplayValue} = renderComponent(mockProps,theme);
    const inputElement = getByDisplayValue('Test');

    expect(inputElement.props.keyboardType).toBe('numeric');
  });
});
