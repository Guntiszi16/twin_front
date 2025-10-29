import React from 'react';
import {render} from '@testing-library/react-native';
import {CombinedContextProvider} from '../CombinedProvider';
import { Text } from 'react-native';

// Mocking each of the providers
jest.mock('../AppProvider', () => ({
  AppProvider: ({children}: {children: React.ReactNode}) => <>{children}</>,
}));

jest.mock('../StoreProvider', () => ({
  StoreProvider: ({children}: {children: React.ReactNode}) => <>{children}</>,
}));

jest.mock('../SocketProvider', () => ({
  SocketProvider: ({children}: {children: React.ReactNode}) => <>{children}</>,
}));

jest.mock('../ThemeProvider', () => ({
  ThemeProvider: ({children}: {children: React.ReactNode}) => <>{children}</>,
}));

jest.mock('../ExtraInfoProvider', () => ({
  HotelExtraInfoProvider: ({children}: {children: React.ReactNode}) => (
    <>{children}</>
  ),
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
    setItem: jest.fn(() => Promise.resolve()),
    getItem: jest.fn(() => Promise.resolve(null)),
    removeItem: jest.fn(() => Promise.resolve()),
    clear: jest.fn(() => Promise.resolve()),
  }));
  
jest.mock('redux-persist/integration/react', () => ({
  PersistGate: ({children}: {children: React.ReactNode}) => <>{children}</>,
}));

jest.mock('react-native-autocomplete-dropdown', () => ({
  AutocompleteDropdownContextProvider: ({
    children,
  }: {
    children: React.ReactNode;
  }) => <>{children}</>,
}));

describe('CombinedContextProvider', () => {
  it('renders correctly with all the providers', () => {
    const TestComponent = () => <Text>Test Component</Text>;

    const {getByText} = render(
      <CombinedContextProvider>
        <TestComponent />
      </CombinedContextProvider>,
    );

    // Verify that the child component is rendered inside the providers
    expect(getByText('Test Component')).toBeTruthy();
  });
});
