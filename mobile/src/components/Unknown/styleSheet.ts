import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {
      backgroundColor: '#FF0000',
      padding: 8,
      borderWidth: 1,
      borderColor: 'grey',
    },
  });
}
