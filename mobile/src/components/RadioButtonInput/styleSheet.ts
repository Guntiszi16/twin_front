import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      flexWrap: 'wrap',
      rowGap: 10,
    },
    radioText: {
      color: theme.colors.textSecondary,
      paddingLeft: 3,
      paddingRight: 3,
    },
  });
}
