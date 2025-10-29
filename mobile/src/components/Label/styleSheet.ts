import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {},
    pressableItem: {},
    text: {
      color: theme.colors.textPrimary,
    },
    fontStyle1: {
      fontStyle: 'italic'
    },
    fontStyle2: {
      fontStyle: 'normal'
    }
  });
}
