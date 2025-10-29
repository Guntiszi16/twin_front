import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {Autocomplete} from '.'; // Path to your component
import {ThemeContext} from '../../providers'; // Assuming this is where your ThemeContext is
import {AutocompleteDropdown} from 'react-native-autocomplete-dropdown'; // Mock this dropdown component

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

// Mock the AutocompleteDropdown component
jest.mock('react-native-autocomplete-dropdown', () => {
  return {
    AutocompleteDropdown: jest.fn(() => null), // Mock a basic dropdown for testing
  };
});

describe('Autocomplete', () => {
  const mockOnChange = jest.fn();
  const mockSendUiComponentQuery = jest.fn();

  const mockTheme = {
    colors: {
      background: '#ffffff',
      textPrimary: '#000000',
    },
  };

  const mockComponent = {
    comp_id: 'autocomplete-1',
    backgroundColor: '#ffffff',
    textColor: '#000000',
    placeholder: 'Search...',
    options: [
      {value: '1', label: 'Option 1'},
      {value: '2', label: 'Option 2'},
    ],
  };

  const mockMessage = {
    messageId: 'msg-1',
  };

  const mockData = {
    'autocomplete-1': '1', // Assuming previously selected value
  };

  beforeEach(() => {
    mockOnChange.mockClear();
    mockSendUiComponentQuery.mockClear();
  });

  it('renders correctly and shows initial value', () => {
    const {getByPlaceholderText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Autocomplete
          component={mockComponent}
          data={mockData}
          message={mockMessage}
          onChange={mockOnChange}
          sendUiComponentQuery={mockSendUiComponentQuery}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const input = getByPlaceholderText('Search...');
      expect(input.props.value).toBe('Option 1');
    });
  });

  it('updates input text when typing', () => {
    const {getByPlaceholderText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Autocomplete
          component={mockComponent}
          data={mockData}
          message={mockMessage}
          onChange={mockOnChange}
          sendUiComponentQuery={mockSendUiComponentQuery}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const input = getByPlaceholderText('Search...');
      fireEvent.changeText(input, 'Opt');
      expect(input.props.value).toBe('Opt');
      expect(mockSendUiComponentQuery).toHaveBeenCalled();
    });
  });

  it('calls onChange when an item is selected', () => {
    const {getByPlaceholderText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Autocomplete
          component={mockComponent}
          data={mockData}
          message={mockMessage}
          onChange={mockOnChange}
          sendUiComponentQuery={mockSendUiComponentQuery}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const input = getByPlaceholderText('Search...');

      // Simulate selecting an item from the dropdown
      fireEvent(input, 'onSelectItem', {id: '2', title: 'Option 2'});
      expect(mockOnChange).toHaveBeenCalledWith(mockComponent, '2');
      expect(input.props.value).toBe('Option 2');
    });
  });

  it('sends async query when typing', () => {
    const {getByPlaceholderText} = render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Autocomplete
          component={mockComponent}
          data={mockData}
          message={mockMessage}
          onChange={mockOnChange}
          sendUiComponentQuery={mockSendUiComponentQuery}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      const input = getByPlaceholderText('Search...');

      fireEvent.changeText(input, 'New query');

      expect(mockSendUiComponentQuery).toHaveBeenCalledWith(
        'msg-1',
        'autocomplete-1',
        mockComponent.search_action,
        'New query',
        mockComponent.search_category,
      );
    });
  });

  it('sends async query when default value not in option list', () => {

    const mockData = {
      'autocomplete-1': '3', // Assuming previously selected value
    };

    const mockResult = [
      { label: "Option 3", value: "3" },
      { label: "Option 4", value: "4" },
    ];
    mockSendUiComponentQuery.mockResolvedValue(mockResult);

    render(
      <ThemeContext.Provider value={{theme: mockTheme}}>
        <Autocomplete
          component={mockComponent}
          data={mockData}
          message={mockMessage}
          onChange={mockOnChange}
          sendUiComponentQuery={mockSendUiComponentQuery}
        />
      </ThemeContext.Provider>,
    );

    waitFor(() => {
      expect(mockSendUiComponentQuery).toHaveBeenCalled();
    });
  });
});
