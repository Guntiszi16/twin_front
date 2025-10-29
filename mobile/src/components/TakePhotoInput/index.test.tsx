import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {ThemeContext} from '../../providers';
import {launchCamera} from 'react-native-image-picker';
import {TakePhotoInput} from '.';
import {Form, Provider} from '@ant-design/react-native';
import {View} from 'react-native';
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

// Mock the react-native-image-picker
jest.mock('react-native-image-picker', () => ({
  launchCamera: jest.fn(),
}));

// Mock the Toast component to prevent actual UI behavior during tests
jest.mock('@ant-design/react-native', () => ({
  Toast: {
    info: jest.fn(),
  },
}));

const mockOnChange = jest.fn();
const mockComponent = {
  id: 'take_photo',
  type: 'input:take_photo',
  ui_args: null,
  label: 'Take Photo',
  label_icon: null,
  placeholder: null,
  user_value: null,
  default_value: null,
  validation_rules: {},
  submit_on_change: false,
};

const mockData = {photoInput: []};
const theme = {
  colors: {
    textPrimary: '#000',
    primary: '#00f',
    success: '#0f0',
    error: '#f00',
  },
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe('TakePhotoInput Component', () => {
  // Helper to render component
  const renderComponent = () => {
    return render(
      <ThemeContext.Provider value={{ theme }}>
       
          <View style={{flex: 1}}>
            <TakePhotoInput
            data={mockData}
            component={mockComponent}
            onChange={mockOnChange}
            args={undefined}
            withoutForm={true}
            />
          </View>
          
      </ThemeContext.Provider>,
    );
  };

  it('Camera button renders correctly', () => {
    const {getByTestId} = renderComponent();
    // Test if the button is present
    const cameraButton = getByTestId('Take a picture');
    expect(cameraButton).toBeTruthy();
  });
 
  it('handles camera button press and directly submits the image', async () => {
    // Mock the launchCamera to call the responseHandler with a simulated response
    launchCamera.mockImplementation((options, responseHandler) => {
      const mockResponse = {
        didCancel: false,
        assets: [
          {
            base64: 'mockBase64String',
            uri: 'mockUri',
            fileName: 'mockImage.jpg',
            type: 'image/jpeg',
            fileSize: 12345,
          },
        ],
      };
      responseHandler(mockResponse);
    });

    const {getByTestId} = renderComponent();
    const cameraButton = getByTestId('Take a picture');

    // Simulate pressing the camera button
    fireEvent.press(cameraButton);

    // Wait for the onChange to be called directly after the image is captured
    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, [
        {
          content: expect.any(ArrayBuffer),
          metadata: {
            name: 'mockImage.jpg',
            type: 'image/jpeg',
            size: 12345,
            uid: 1234,
            thumburl: 'mockUri', 
            success: true,
          },
        },
      ]);
    });
  });
});
