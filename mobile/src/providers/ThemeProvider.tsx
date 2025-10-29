import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useColorScheme, useWindowDimensions } from 'react-native';
import { ThemeName, ITwinTheme, MarineTheme, VeggiesTheme } from '@twin-shared';
import { useSocketContext } from './SocketProvider';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  PUSH_NOTIFICATION_DEVICE_ID,
  SYSTEM_FONT_SCALE_VALUE,
} from '@twin-shared/lib/constants';
import { useSelector } from 'react-redux';
import { AppDispatch, RootState, useAppDispatch } from '../app/store';
import {
  setAppSettings,
} from '../features/app/appSlice';
import { defaultFontScaleValue } from '../utility';

interface ContextProps {
  readonly theme: ITwinTheme;
  readonly isDark: boolean;
  readonly fontScale: number;
  readonly allowFontScaling: boolean;
  toggleTheme: (name?: ThemeName) => void;
  changeFontScale: (scale: number) => void;
}

export const ThemeContext = createContext<ContextProps>({
  theme: MarineTheme.Light,
  isDark: false,
  fontScale: 1,
  allowFontScaling: true,
  toggleTheme: (name?: ThemeName) => { },
  changeFontScale: (scale: number) => { }
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [activeThemeName, setActiveThemeName] = useState<ThemeName>(
    ThemeName.MARINE,
  );
  const [theme, setTheme] = useState<ITwinTheme>(MarineTheme.Light);
  const [isDark, setIsDark] = useState(false);
  const  {appSettings} = useSelector((state: RootState) => state.app);
  const fontScale = appSettings?.fontScale ?? defaultFontScaleValue;
  const dispatch: AppDispatch = useAppDispatch();
  const [allowFontScaling, setAllowFontScaling] = useState(true);
  const colorScheme = useColorScheme();
  const { fontScale: systemFontScale } = useWindowDimensions();
  const { setUserSettings } = useSocketContext();

  useEffect(() => {
    setTheme(colorScheme === 'dark' ? MarineTheme.Dark : MarineTheme.Light);
    setIsDark(colorScheme === 'dark');
  }, [colorScheme]);

  useEffect(() => {
    console.log("System Font Scale ", systemFontScale)
    dispatch(setAppSettings({fontScale: systemFontScale}))
    setAllowFontScaling(systemFontScale >= defaultFontScaleValue)
    updateUserSettings(systemFontScale)
  }, [systemFontScale])

  const updateUserSettings = async (systemValue: number) => {
    const scaleValue = await AsyncStorage.getItem(SYSTEM_FONT_SCALE_VALUE)
    const deviceId = await AsyncStorage.getItem(PUSH_NOTIFICATION_DEVICE_ID)
    if(!scaleValue) {
      await AsyncStorage.setItem(SYSTEM_FONT_SCALE_VALUE, systemValue.toString())
      setUserSettings({ deviceId, fontScale: systemValue })
    } else {
      const lastSaved = parseFloat(scaleValue);
      if (lastSaved !== systemValue) {
        await AsyncStorage.setItem(SYSTEM_FONT_SCALE_VALUE, systemValue.toString())
        setUserSettings({ deviceId, fontScale: systemValue });
      }
    }
  }

  const toggleTheme = (name?: ThemeName) => {
    if (name) {
      setActiveThemeName(name);
      if (name === ThemeName.MARINE) {
        setTheme(theme.isDark ? MarineTheme.Dark : MarineTheme.Light);
      } else {
        setTheme(theme.isDark ? VeggiesTheme.Dark : VeggiesTheme.Light);
      }
    } else {
      setActiveThemeName(
        activeThemeName === ThemeName.MARINE
          ? ThemeName.VEGGIES
          : ThemeName.MARINE,
      );
    }
  };

  const changeFontScale = (scale: number) => {
    if (scale) {
      dispatch(setAppSettings({fontScale: scale}))
      setAllowFontScaling(systemFontScale >= defaultFontScaleValue)
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark, fontScale, allowFontScaling, changeFontScale }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('ThemeContext must be used inside the ThemeProvider');
  }

  return context;
};
