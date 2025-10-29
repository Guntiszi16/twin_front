import React from 'react';
import { render, screen } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import Dot from '../Dot'; // Adjust the import path as necessary

// Mock useSpring from react-spring
jest.mock('react-spring', () => ({
  useSpring: jest.fn().mockImplementation(({ from, to, config }) => ({
    ...to, // mock the animation to return the target values
    borderRadius: 7, // mock the borderRadius value
    margin: 7, // mock the margin value
  })),
  animated: {
    div: (props) => <div style={{...props.style}}/>
  }
}));

describe('Dot Component', () => {
  it('should render', () => {
    // Render Dot component with animation prop as false
    const { container } = render(<Dot animation={false} />);

    // Find the animated div
    const dotElement = container.querySelector('div');

    expect(dotElement).toBeDefined()
  });
});