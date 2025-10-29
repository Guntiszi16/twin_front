import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {
      marginVertical: 2,
      backgroundColor: theme.colors.background,
      borderRadius: 10,
    },
    extraInfo: {
      flex: 0,
      marginRight: 16,
    },
  });
}
