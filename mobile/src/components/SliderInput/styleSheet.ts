import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
    },
    markerView: {
      height: 30,
      width: 30,
      borderRadius: 50,
      backgroundColor: theme.colors.background,
      borderWidth: 2,
      borderColor: '#378999',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
}
