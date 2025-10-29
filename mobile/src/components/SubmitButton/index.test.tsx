import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {SubmitButton} from '.'; // Adjust the path to your SubmitButton component
import {ThemeContext} from '../../providers'; // Ensure the correct path to your ThemeContext
import {AppText} from '../AppText';
import SendMsg from '@twin-shared/lib/assets/sendmsg.svg';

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

describe('SubmitButton', () => {
  const mockOnSubmit = jest.fn();

  const mockComponent = {
    backgroundColor: '#FF5733',
    textColor: '#FFFFFF',
    label: 'Submit',
    ui_args: {
      mobile: {disabled: false},
    },
  };

  const renderComponent = (
    componentProps = {},
    theme = {colors: {secondary: '#FF5733', textSecondary: '#FFFFFF'}},
  ) => {
    return render(
      <ThemeContext.Provider value={{theme}}>
        <SubmitButton {...componentProps} />
      </ThemeContext.Provider>,
    );
  };

  it('calls onSubmit function when button is pressed', () => {
    const {getByText} = renderComponent({
      messageid: '3',
      component: mockComponent,
      data: {},
      args: {},
      onSubmit: mockOnSubmit,
    });

    const buttonElement = getByText('Submit');
    fireEvent.press(buttonElement);

    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
  });

  it('applies theme colors correctly', () => {
    const {getByText} = renderComponent({
      messageid: '4',
      component: mockComponent,
      data: {},
      args: {},
      onSubmit: mockOnSubmit,
    });

    const buttonText = getByText('Submit');
    expect(buttonText.props.style.color).toBe('#FFFFFF'); // textColor
  });
});
