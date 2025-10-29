import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {
      height: 30,
      width: 60,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingLeft: 5,
      paddingRight: 5,
      backgroundColor: 'green',
      borderRadius: 20,
    },
    runner: {
      position: 'absolute',
      height: 30,
      width: 30,
      backgroundColor: 'white',
      borderRadius: 20,
    },
    runnerActive: {
      transform: [{translateX: 55}],
    },
    firstState: {},
    secondState: {},
  });
}
