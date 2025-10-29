import React from 'react';
import {render, act, fireEvent, waitFor} from '@testing-library/react-native';
import {
  HotelExtraInfoProvider,
  useExtraInfoTooltip,
} from '../ExtraInfoProvider';
import {Text, Button} from 'react-native';

// A test component to use the context in tests
const TestComponent = () => {
  const {extraInfo, offset, id, setExtraInfo, closeExtraInfo} =
    useExtraInfoTooltip();

  return (
    <>
      <Text testID="extra-info">{extraInfo ? extraInfo : 'No Extra Info'}</Text>
      <Text testID="offset">{`Offset: x=${offset.x}, y=${offset.y}`}</Text>
      <Text testID="id">{id ? id : 'No ID'}</Text>
      <Button
        testID="set-info-button"
        title="Set Info"
        onPress={() =>
          setExtraInfo({
            extra_info: 'Test Info',
            offset: {x: 100, y: 200},
            id: '123',
          })
        }
      />
      <Button
        testID="close-info-button"
        title="Close Info"
        onPress={closeExtraInfo}
      />
    </>
  );
};

describe('HotelExtraInfoProvider', () => {
  it('should render with initial context values', () => {
    const {getByTestId} = render(
      <HotelExtraInfoProvider>
        <TestComponent />
      </HotelExtraInfoProvider>,
    );

    expect(getByTestId('extra-info').children[0]).toBe('No Extra Info');
    expect(getByTestId('offset').children[0]).toBe('Offset: x=0, y=0');
    expect(getByTestId('id').children[0]).toBe('No ID');
  });

  it('should update extra info and offset when setExtraInfo is called', () => {
    const {getByTestId} = render(
      <HotelExtraInfoProvider>
        <TestComponent />
      </HotelExtraInfoProvider>,
    );

    // Simulate the setting of extra info
    fireEvent.press(getByTestId('set-info-button'));

    expect(getByTestId('extra-info').children[0]).toBe('Test Info');
    expect(getByTestId('offset').children[0]).toBe('Offset: x=100, y=200');
    expect(getByTestId('id').children[0]).toBe('123');
  });

  it('should clear extra info when closeExtraInfo is called', () => {
    const {getByTestId} = render(
      <HotelExtraInfoProvider>
        <TestComponent />
      </HotelExtraInfoProvider>,
    );

    // Set extra info first
    fireEvent.press(getByTestId('set-info-button'));

    // Close extra info
    fireEvent.press(getByTestId('close-info-button'));

    expect(getByTestId('extra-info').children[0]).toBe('No Extra Info');
    expect(getByTestId('offset').children[0]).toBe('Offset: x=100, y=200');
    expect(getByTestId('id').children[0]).toBe('123');
  });
});
