import { ComponentTypes } from '@twin-shared';
import React, { useContext } from 'react';
import { Text } from 'react-native';
import useStyles from './styleSheet';
import { ThemeContext } from '../../providers';

const FontStyle = {
  BOLD: 'bold',
  ITALIC: 'italic',
  NORMAL: 'normal',
};

export const Label = ({ component, ...props }: { component: any }) => {
  const { theme, fontScale, allowFontScaling } = useContext(ThemeContext);
  const styles = useStyles(theme);
  if (component.comp_type !== ComponentTypes.Label || !component?.text) return <></>;

  const fontSize = component?.fontSize;
  let fontStyle = component?.fontStyle;
  const uiArgs = component.ui_args ?? {};

  if (Array.isArray(fontStyle)) fontStyle = fontStyle[0];

  let styleObj = {};
  switch (fontStyle) {
    case FontStyle.BOLD:
      styleObj = { fontWeight: 600 };
      break;
    case FontStyle.ITALIC:
      styleObj = styles.fontStyle1;
      break;
    case FontStyle.NORMAL:
      styleObj = styles.fontStyle2;
      break;
    default:
      break;
  }

  return (
    <Text
      style={{
        ...styles.text,
        ...uiArgs,
        ...styleObj,
        fontSize: fontSize * fontScale,
      }}
      allowFontScaling={allowFontScaling}>
      {component.text}
    </Text>
  );
};
