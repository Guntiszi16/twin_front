import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {},
    button: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    switchText: {
      textAlign: 'center',
      color: 'white',
      tintColor: 'white',
    },
  });
}
