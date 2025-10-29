import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {},
    pressableItem: {},
    odd: {
      backgroundColor: theme.isDark ? '#444c48' : '#d1d5db',
      borderTopLeftRadius: 0,
      borderTopRightRadius: 20,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      paddingBottom: 0,
    },
    even: {
      backgroundColor: theme.colors.background,
    },
    transparent: {
      backgroundColor: 'transparent',
    },
  });
}
