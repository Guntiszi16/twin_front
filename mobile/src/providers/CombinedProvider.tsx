import React, {ReactNode} from 'react';
import {AppProvider} from './AppProvider';
import {StoreProvider} from './StoreProvider';
import {SocketProvider} from './SocketProvider';
import {ThemeProvider} from './ThemeProvider';
import {AutocompleteDropdownContextProvider} from 'react-native-autocomplete-dropdown';
import {HotelExtraInfoProvider} from './ExtraInfoProvider';
import {PersistGate} from 'redux-persist/integration/react';
import {persistor} from '../app/store';

export const CombinedContextProvider = ({children}: {children: ReactNode}) => {
  return (
    <StoreProvider>
      <PersistGate loading={null} persistor={persistor}>
        <SocketProvider>
          <ThemeProvider>
            <AutocompleteDropdownContextProvider>
              <HotelExtraInfoProvider>
                <AppProvider>{children}</AppProvider>
              </HotelExtraInfoProvider>
            </AutocompleteDropdownContextProvider>
          </ThemeProvider>
        </SocketProvider>
      </PersistGate>
    </StoreProvider>
  );
};
