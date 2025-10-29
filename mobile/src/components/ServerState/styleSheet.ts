import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 10,
    },
    status: {
      textAlign: 'center',
      color: 'black',
      opacity: 0.7,
      fontSize: 16,
    },
    icon: {
      color: 'black',
      opacity: 0.7,
      marginLeft: 12,
      left: -7,
    },
    subView: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      height: 40,
    },
  });
}
