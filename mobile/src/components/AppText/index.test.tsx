import React from 'react';
import {render} from '@testing-library/react-native';
import {AppText} from '.'; // Adjust the path as necessary
import {ThemeContext} from '../../providers/ThemeProvider'; // Adjust the path

// Mock useStyles function
jest.mock('./styleSheet', () =>
  jest.fn(theme => ({
    text: {
      fontSize: 16,
      color: theme.colors.textPrimary,
    },
  })),
);

describe('AppText', () => {
  const mockTheme = {
    colors: {
      textPrimary: '#000000', // Example theme color
    },
  };

  const renderAppText = props => {
    return render(
      <ThemeContext.Provider value={{theme: mockTheme, fontScale: 1}}>
        <AppText {...props} />
      </ThemeContext.Provider>,
    );
  };

  test('renders correctly', () => {
    const customStyle = {fontWeight: 'bold', fontSize: 20};

    const result = renderAppText({
      children: 'Styled Text',
      style: customStyle,
    }).toJSON();
    expect(result).toMatchSnapshot();
  });

  it('renders correctly with provided children', () => {
    const {getByText} = renderAppText({children: 'Hello World'});

    // Check if the text "Hello World" is rendered
    const textElement = getByText('Hello World');
    expect(textElement).toBeTruthy();
  });

  it('applies styles from both theme and props', () => {
    const customStyle = {fontWeight: 'bold', fontSize: 20};

    const {getByText} = renderAppText({
      children: 'Styled Text',
      style: customStyle,
    });

    const textElement = getByText('Styled Text');

    // Verify the text content
    expect(textElement).toBeTruthy();

    // Check if the styles are applied correctly
    expect(textElement.props.style).toEqual(
      expect.objectContaining({
        fontSize: 20, // Overriding theme font size
        fontWeight: 'bold', // Custom style
        color: '#000000', // From mock theme
      }),
    );
  });

  it('applies default theme style when no custom style is provided', () => {
    const {getByText} = renderAppText({children: 'Default Style'});

    const textElement = getByText('Default Style');

    // Verify the default style from theme
    expect(textElement.props.style).toEqual(
      expect.objectContaining({
        fontSize: 14, // From mock useStyles
        color: '#000000', // From mockTheme
      }),
    );
  });
});
