import { ITwinTheme, ThemeName } from "./ITwinTheme";
import { TwinBaseTheme } from "./TwinBaseTheme";
import { Base64Images as DarkImages } from "../assets/images/veggies_dark/base64";
import { Base64Images as LightImages } from "../assets/images/veggies_light/base64";

const ThemeConfig: ITwinTheme = {
  name: ThemeName.VEGGIES,
  isDark: false,
  colors: {
    ...TwinBaseTheme.colors,
  },
  colorList: [
   "#4B0082",  // Indigo
  "#FF7F50",  // Coral
  "#6A5ACD",  // Slate blue
  "#20B2AA",  // Light sea green
  "#FF6347",  // Tomato
  "#4682B4",  // Steel blue
  "#DA70D6",  // Orchid
  "#40E0D0",  // Turquoise
  "#8A2BE2",  // Blue violet
  "#F08080",  // Light coral
  "#5F9EA0",  // Cadet blue
  "#DDA0DD",  // Plum
  "#6495ED",  // Cornflower blue
  "#FF8C00",  // Dark orange
  "#9370DB",  // Medium purple
  "#3CB371",  // Medium sea green
  "#7B68EE",  // Medium slate blue
  "#B22222",  // Firebrick
  "#32CD32",  // Lime green
  "#FF4500"   // Orange red
  ], 
  font: "",
  backgroundImage: {
    mobile: LightImages["1080_1920"],
    tab: LightImages["1920_1080"],
    desktop: LightImages["2048_2048"],
  },
};

const DarkThemeConfig: ITwinTheme = {
  name: ThemeName.VEGGIES,
  isDark: true,
  colors: {
    primary: "#148898", // Primary color
    secondary: "#DD7E6B", // Secondary color
    tertiary: "#2b2401",
    background: "#000000", // Background color
    surface: "#808080", // Surface color
    textPrimary: "#FFFFFF", // Primary text color
    textSecondary: "#e8e8e8", // Secondary text color
    disabledText: "#BDBDBD", // Disabled text color
    border: "#E0E0E0", // Border color
    success: "#4CAF50", // Success color
    warning: "#FFC107", // Warning color
    error: "#F44336", // Error color
    info: "#2196F3", // Info color
    hover: "#1565C0", // Hover state color
    active: "#0D47A1", // Active state color
    disabledBackground: "#F0F0F0", // Disabled background color
    disabledBorder: "#E0E0E0", // Disabled border color
  },
  colorList: [
    "#4B0082",  // Indigo
   "#FF7F50",  // Coral
   "#6A5ACD",  // Slate blue
   "#20B2AA",  // Light sea green
   "#FF6347",  // Tomato
   "#4682B4",  // Steel blue
   "#DA70D6",  // Orchid
   "#40E0D0",  // Turquoise
   "#8A2BE2",  // Blue violet
   "#F08080",  // Light coral
   "#5F9EA0",  // Cadet blue
   "#DDA0DD",  // Plum
   "#6495ED",  // Cornflower blue
   "#FF8C00",  // Dark orange
   "#9370DB",  // Medium purple
   "#3CB371",  // Medium sea green
   "#7B68EE",  // Medium slate blue
   "#B22222",  // Firebrick
   "#32CD32",  // Lime green
   "#FF4500"   // Orange red
   ], 
  font: "",
  backgroundImage: {
    mobile: DarkImages["1080_1920"],
    tab: DarkImages["1920_1080"],
    desktop: DarkImages["2048_2048"],
  },
};

export const VeggiesTheme = { Light: ThemeConfig, Dark: DarkThemeConfig };
