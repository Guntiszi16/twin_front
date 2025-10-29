import {render, waitFor} from '@testing-library/react-native';
import {StoreProvider} from '../StoreProvider';
import {useSelector} from 'react-redux';
import {RootState} from '../../app/store';
import React from 'react';
import { View } from '@ant-design/react-native';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const CustomTestComponent = () => {
  const textChat = useSelector((state: RootState) => state.chat.textChat);

  return (
    <View>
      <View data-testid="token">Test Component</View>
    </View>
  );
};

describe('StoreProvider', () => {
  it('Should render child component', () => {
    const {getByText} = render(
      <StoreProvider>
        <CustomTestComponent />
      </StoreProvider>,
    );

    waitFor(() => {
      expect(getByText('Test Component')).toBeDefined();
    });
  });
});
