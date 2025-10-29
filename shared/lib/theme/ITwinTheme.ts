export interface ITwinTheme {
  name: ThemeName | string | null;
  isDark: boolean;
  colors: {
    primary: string;
    secondary: string;
    tertiary: string;
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
    disabledText: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    hover: string;
    active: string;
    disabledBackground: string;
    disabledBorder: string;
  };
  colorList: string[];
  font: string;
  backgroundImage: {
    mobile: string | null;
    tab: string | null;
    desktop: string | null;
  };
}

export enum ThemeName {
  MARINE = "marine",
  VEGGIES = "veggies",
}
