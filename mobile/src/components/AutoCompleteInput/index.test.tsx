import React from 'react';
import { render } from '@testing-library/react-native';
import { AutoCompleteInput } from '.'; // Adjust path if needed
import { Autocomplete } from '../Autocomplete'; // Assuming Autocomplete is in the same directory

// Mock the Autocomplete component
jest.mock('../Autocomplete', () => {
  return {
    Autocomplete: jest.fn(() => null), // Return a basic mock component
  };
});

describe('AutoCompleteInput', () => {
  const mockOnChange = jest.fn();
  const mockSendUiComponentQuery = jest.fn();
  
  const mockComponent = {
    id: 'autocomplete-component',
    placeholder: 'Search...',
    options: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
    ],
  };

  const mockMessage = {
    messageId: 'msg-1',
  };

  const mockData = {
    'autocomplete-component': '1',
  };

  it('renders the Autocomplete component with correct props', () => {
    const { getByTestId } = render(
      <AutoCompleteInput
        data={mockData}
        component={mockComponent}
        message={mockMessage}
        onChange={mockOnChange}
        sendUiComponentQuery={mockSendUiComponentQuery}
      />
    );

    // Ensure Autocomplete is rendered
    expect(Autocomplete).toHaveBeenCalledWith(
      expect.objectContaining({
        component: mockComponent,
        data: mockData,
        message: mockMessage,
        onChange: mockOnChange,
        sendUiComponentQuery: mockSendUiComponentQuery,
      }),
      {}
    );
  });

  it('renders without crashing', () => {
    const { getByTestId } = render(
      <AutoCompleteInput
        data={mockData}
        component={mockComponent}
        message={mockMessage}
        onChange={mockOnChange}
        sendUiComponentQuery={mockSendUiComponentQuery}
      />
    );

    expect(getByTestId).toBeTruthy();
  });
});