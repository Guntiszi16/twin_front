import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { ThemeName, ITwinTheme, MarineTheme, VeggiesTheme } from "@twin-shared";
import { useSelector } from "react-redux";
import { AppDispatch, RootState, useAppDispatch } from "../app/store";
import { setAppSettings } from "../features/app/appSlice";
import { defaultFontScaleValue } from "../utility";

interface ContextProps {
  readonly theme: ITwinTheme;
  readonly isDark: boolean;
  readonly fontScale: number;
  toggleTheme: (name?: ThemeName) => void;
  changeFontScale: (scale: number) => void;
}

export const ThemeContext = createContext<ContextProps>({
  theme: MarineTheme.Light,
  isDark: false,
  fontScale: null,
  toggleTheme: (name?: ThemeName) => {},
  changeFontScale: (scale: number) => { }
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [activeThemeName, setActiveThemeName] = useState<ThemeName>(
    ThemeName.MARINE
  );
  const [theme, setTheme] = useState<ITwinTheme>(MarineTheme.Light);
  const [isDark, setIsDark] = useState(false);
  const {appSettings} = useSelector((state: RootState) => state.app);
  const fontScale = appSettings?.fontScale ?? defaultFontScaleValue;
  const dispatch: AppDispatch = useAppDispatch();
  
  useEffect(() => {
    const darkThemeMatchQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );
    darkThemeMatchQuery?.addListener(matchMediaListener);
    return () => darkThemeMatchQuery?.removeListener(matchMediaListener);
  }, []);

  const matchMediaListener = (e) => {
    setIsDark(e.matches);
    setTheme(e.matches ? MarineTheme.Dark : MarineTheme.Light);
  };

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
          : ThemeName.MARINE
      );
    }
  };

  const changeFontScale = (scale: number) => {
    if (scale) {
      dispatch(setAppSettings({fontScale: scale}))
    }
  }
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, fontScale, isDark, changeFontScale }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("ThemeContext must be used inside the ThemeProvider");
  }

  return context;
};
