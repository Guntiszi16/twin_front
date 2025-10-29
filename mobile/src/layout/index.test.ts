import { Dimensions } from 'react-native';
import layout, { ILayout } from '.'; // Adjust the path as needed

describe('layout', () => {

  it('should return the correct width and height from Dimensions', () => {
    // Expected values based on the mock
    const expectedLayout: ILayout = {
      width: 750,
      height: 1334,
    };

    expect(layout).toEqual(expectedLayout);
  });
});