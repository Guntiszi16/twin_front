import React from 'react';
import {render} from '@testing-library/react-native';
import {PulseCircle} from '.';
import {Animated} from 'react-native';

// jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

describe('PulseCircle', () => {
  it('renders correctly with provided color and style', () => {
    const {getByTestId} = render(
      <PulseCircle color="blue" style={{width: 100, height: 100}} />,
    );

    const animatedView = getByTestId('pulse-circle');

    // Check if the background color is applied correctly
    expect(animatedView.props.style).toEqual({
      alignContent: 'center',
      backgroundColor: 'blue',
      borderRadius: 17.5,
      display: 'flex',
      height: 100,
      justifyContent: 'center',
      opacity: 0,
      transform: [{scale: 0.8999999999999999}],
      width: 100,
    });
  });
});
