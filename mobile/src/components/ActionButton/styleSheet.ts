import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      marginBottom:8
    },
    font14: {
      fontSize: 14,
      fontWeight: '600',
    },
  });
}
