import React, { useContext } from 'react';
import { ReactNode } from 'react';
import { StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import { ThemeContext } from '../../providers/ThemeProvider';
import useStyles from './styleSheet';
import { defaultFontSize } from '../../utility';

export interface AppTextProps extends TextProps {
  children?: ReactNode;
  style?: TextStyle;
}

export const AppText = (props: AppTextProps) => {
  const { theme, allowFontScaling, fontScale } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const { children, style, numberOfLines } = props;
  const fontSize = StyleSheet.flatten(style)?.fontSize || defaultFontSize;
  return <Text numberOfLines={numberOfLines} allowFontScaling={allowFontScaling} style={{ ...styles.text, ...style, fontSize: fontSize * fontScale}}>{children}</Text>;
};
