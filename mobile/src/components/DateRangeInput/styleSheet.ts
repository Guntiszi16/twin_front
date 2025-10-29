import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {
      color: theme.colors.textPrimary,
      textAlign: 'right',
      paddingRight: 0,
    },
    container: {
      marginTop: 2,
      marginBottom: 2,
      paddingTop: 6,
      paddingBottom: 6,
      height: 44,
      backgroundColor:  theme.colors.background,
      borderRadius: 10,
    },
    pressableItem: {
      color: theme.colors.textPrimary,
      textAlign: 'right',
    },
  });
}
