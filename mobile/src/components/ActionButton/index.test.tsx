import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {ActionButton} from '.'; // Adjust the path as necessary
import {ThemeContext} from '../../providers/ThemeProvider'; // Adjust the path
import {useSocketContext} from '../../providers'; // Adjust the path
import {AppText} from '../AppText'; // Adjust the path

// Mock useStyles function
jest.mock('./styleSheet', () =>
  jest.fn(() => ({
    container: {padding: 10},
    font14: {fontSize: 14},
  })),
);

// Mock useSocketContext function
jest.mock('../../providers', () => ({
  useSocketContext: jest.fn(),
}));

describe('ActionButton', () => {
  const mockSendUiComponentAction = jest.fn();
  const mockTheme = {
    colors: {primary: '#123456', textPrimary: '#ffffff'},
  };

  beforeEach(() => {
    // Reset mock before each test
    mockSendUiComponentAction.mockClear();
    (useSocketContext as jest.Mock).mockReturnValue({
      sendUiComponentAction: mockSendUiComponentAction,
    });
  });

  const renderActionButton = componentProps => {
    return render(
      <ThemeContext.Provider value={{theme: mockTheme, fontScale:1}}>
        <ActionButton {...componentProps} />
      </ThemeContext.Provider>,
    );
  };

  test('renders correctly', () => {
    const componentProps = {
      msgid: 'test-msg-id',
      data: {key: 'value'},
      component: {
        comp_id: 'test-id',
        label: 'Test Button',
        backgroundColor: '#654321',
        textColor: '#abcdef',
        ui_args: {mobile: {padding: 5}},
      },
      args: {},
    };

    const result = renderActionButton(componentProps).toJSON();
    expect(result).toBeTruthy();
  });

  it('renders correctly with provided props', () => {
    const componentProps = {
      msgid: 'test-msg-id',
      data: {key: 'value'},
      component: {
        comp_id: 'test-id',
        label: 'Test Button',
        backgroundColor: '#654321',
        textColor: '#abcdef',
        ui_args: {mobile: {padding: 5}},
      },
      args: {},
    };

    const {getByText} = renderActionButton(componentProps);

    // Check if the button's label is rendered
    const buttonLabel = getByText('Test Button');
    expect(buttonLabel).toBeTruthy();

    // Check if the button's text has the correct color
    expect(buttonLabel.props.style).toEqual({color: '#abcdef', fontSize: 14});

    // Check if the button's style includes the background color and other styles
    const buttonElement = buttonLabel.parent.parent; // Button wraps AppText and inside View
    expect(buttonElement.props.style).toEqual({fontSize: 14, color: '#abcdef'});
  });

  it('applies default theme colors if no backgroundColor or textColor is provided', () => {
    const componentProps = {
      msgid: 'test-msg-id',
      data: {key: 'value'},
      component: {comp_id: 'test-id', label: 'Test Button'},
      args: {},
    };

    const {getByText} = renderActionButton(componentProps);

    // Check if the default theme colors are applied
    const buttonLabel = getByText('Test Button');
    expect(buttonLabel.props.style).toEqual({color: '#ffffff', fontSize: 14});

    const buttonElement = buttonLabel.parent.parent;
    expect(buttonElement.props.style).toEqual({fontSize: 14, color: '#ffffff'});
  });

  it('calls sendUiComponentAction when button is pressed', () => {
    const componentProps = {
      msgid: 'test-msg-id',
      data: {key: 'value'},
      component: {comp_id: 'test-id', label: 'Test Button', action: 'test-action'},
      args: {},
    };

    const {getByText} = renderActionButton(componentProps);

    // Simulate button press
    const buttonLabel = getByText('Test Button');
    fireEvent.press(buttonLabel.parent); // parent is the Button element

    // Verify sendUiComponentAction is called with correct arguments
    expect(mockSendUiComponentAction).toHaveBeenCalledTimes(1);
    expect(mockSendUiComponentAction).toHaveBeenCalledWith(
      'test-msg-id',
      'test-id',
      'test-action',
      {key: 'value'},
      {}
    );
  });
});
