import React from 'react';
import {render} from '@testing-library/react-native';
import {TruncateText} from '.'; // Adjust the path

jest.mock('react-native-permissions', () =>
  require('react-native-permissions/mock'),
);

describe('TruncateText', () => {
  const renderComponent = (props = {}) => render(<TruncateText text={''} style={undefined} {...props} />);

  it('renders the text correctly', () => {
    const textValue = 'This is a long text that should be truncated';
    const {getByText} = renderComponent({
      text: textValue,
      style: {color: 'black'},
    });

    // Check that the Text component is rendered with the correct text
    expect(getByText(textValue)).toBeTruthy();
  });

  it('applies numberOfLines and ellipsizeMode properties', () => {
    const textValue = 'This is a long text that should be truncated';
    const {getByText} = renderComponent({
      text: textValue,
      style: {color: 'black'},
    });

    const textComponent = getByText(textValue);

    // Check if numberOfLines and ellipsizeMode are correctly set
    expect(textComponent.props.numberOfLines).toBe(1);
    expect(textComponent.props.ellipsizeMode).toBe('tail');
  });

  it('applies the correct styles to the text', () => {
    const textValue = 'This is a long text that should be truncated';
    const style = {color: 'red', fontSize: 16};
    const {getByText} = renderComponent({text: textValue, style});

    // Check if the correct styles are applied
    const textComponent = getByText(textValue);
    expect(textComponent.props.style).toEqual(style);
  });
});
