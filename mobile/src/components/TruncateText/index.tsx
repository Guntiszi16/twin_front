import React, { useContext } from 'react';
import {StyleSheet, Text} from 'react-native';
import { ThemeContext } from '../../providers';
import { defaultFontSize } from '../../utility';

export const TruncateText = ({text, style}: {text: string; style: any}) => {
  const {allowFontScaling, fontScale} = useContext(ThemeContext);
  const fontSize = StyleSheet.flatten(style)?.fontSize || defaultFontSize;
  return (
    <Text allowFontScaling={allowFontScaling} numberOfLines={1} ellipsizeMode="tail" style={{...style, fontSize: fontSize * fontScale}}>
      {text}
    </Text>
  );
};
