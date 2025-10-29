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
      marginTop: 8,
      marginBottom: 8,
    },
    inner: {
      backgroundColor: '#A1865E',
      borderColor: '#A1865E',
    }
  });
}
