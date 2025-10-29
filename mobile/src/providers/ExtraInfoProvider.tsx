import React from 'react';
import {
  createContext,
  useCallback,
  useContext,
  useState,
  ReactNode,
} from 'react';

interface HotelExtraInfoModalContextType {
  closeExtraInfo: () => void;
  extraInfo: any;
  offset: any;
  id: string,
  setExtraInfo: (data: any) => void;
}

const HotelExtraInfoModalContext =
  createContext<HotelExtraInfoModalContextType>({
    closeExtraInfo: () => {},
    extraInfo: null,
    offset: {},
    id: '',
    setExtraInfo: data => {},
  });

export const HotelExtraInfoProvider = ({children}: {children: ReactNode}) => {
  const [extraInfo, setExtraInfo] = useState(null);
  const [offset, setOffset] = useState({x:0, y:0});
  const [id, setId] = useState('');
  const closeExtraInfo = useCallback(() => setExtraInfo(null), []);
  const setExtraInfoDialog = ({extra_info, offset, id}: any) => {
    setExtraInfo(extra_info);
    setOffset(offset);
    setId(id)
  };

  return (
    <HotelExtraInfoModalContext.Provider
      value={{
        extraInfo,
        offset,
        setExtraInfo: setExtraInfoDialog,
        closeExtraInfo,
        id
      }}>
      {children}
    </HotelExtraInfoModalContext.Provider>
  );
};

export const useExtraInfoTooltip = () =>
  useContext<HotelExtraInfoModalContextType>(HotelExtraInfoModalContext);
