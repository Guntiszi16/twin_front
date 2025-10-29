import React, { useEffect } from "react";
import { useThemeContext } from "../../providers";

interface UserSettingsProps {
  args: any;
}

export const UserSettings = (props: UserSettingsProps) => {
  const { args } = props;
  const { theme_name, font_scale } = args || {};
  const { theme, toggleTheme, changeFontScale } = useThemeContext();

  useEffect(() => {
    if (theme_name && theme.name !== theme_name) {
      toggleTheme(theme_name);
    }
  }, [theme_name]);

  useEffect(() => {
    changeFontScale(font_scale);
  }, [font_scale]);

  return <></>;
};
