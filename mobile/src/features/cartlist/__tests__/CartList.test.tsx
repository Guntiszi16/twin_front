import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import {useSelector} from 'react-redux';
import {CartList} from '..'; // Update the path accordingly
import {StationaryType} from '@twin-shared';
import {View} from 'react-native';

// Mock the components being used inside CartList
jest.mock('../../../components', () => ({
  YourCart: jest.fn(() => 'YourCart'), // Mock YourCart
}));

jest.mock('../../../components/YourList', () => ({
  YourList: jest.fn(() => 'YourList'), // Mock YourList
}));

// Mock the Redux useSelector hook
jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
}));

describe('CartList', () => {
  it('renders YourCart when cart action is "show"', () => {
    // Mock the selector to return a state where cart is showing
    (useSelector as jest.Mock).mockReturnValue({
      cart: {action: 'show'},
      list: {action: 'hide'},
    });

    const {getByText} = render(<CartList />);

    waitFor(() => {
      // Assert that YourCart is rendered
      expect(getByText('YourCart')).toBeTruthy();
    });
  });

  it('renders YourList when list action is "show"', () => {
    // Mock the selector to return a state where list is showing
    (useSelector as jest.Mock).mockReturnValue({
      cart: {action: 'hide'},
      list: {action: 'show'},
    });

    const {getByText} = render(<CartList />);

    waitFor(() => {
      // Assert that YourList is rendered
      expect(getByText('YourList')).toBeTruthy();
    });
  });

  it('renders both YourCart and YourList when both actions are "show"', () => {
    // Mock the selector to return a state where both cart and list are showing
    (useSelector as jest.Mock).mockReturnValue({
      cart: {action: 'show'},
      list: {action: 'show'},
    });

    const {getByText} = render(<CartList />);

    waitFor(() => {
      // Assert that both YourCart and YourList are rendered
      expect(getByText('YourCart')).toBeTruthy();
      expect(getByText('YourList')).toBeTruthy();
    });
  });

  it('renders nothing when both actions are "hide"', () => {
    // Mock the selector to return a state where both cart and list are hidden
    (useSelector as jest.Mock).mockReturnValue({
      cart: {action: 'hide'},
      list: {action: 'hide'},
    });

    const {getByText} = render(<CartList />);

    waitFor(() => {
      // Assert that neither YourCart nor YourList are rendered
      expect(getByText('YourCart')).toBeNull();
      expect(getByText('YourList')).toBeNull();
    });
  });
});
