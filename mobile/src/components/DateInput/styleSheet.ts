import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {
      color: theme.colors.textSecondary,
      textAlign: 'right',
      marginHorizontal: -6
    },
    container: {
      marginTop: 2,
      marginBottom: 2,
      backgroundColor:  theme.colors.background,
      borderRadius: 10,
      marginVertical: 30,
      overflow: 'hidden',
    },
    header: {
      backgroundColor: theme.isDark ? '#444c48' : 'white'
    }
  });
}
