import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';


export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {
      flexDirection: 'row',
      flexGrow: 1,
      justifyContent: 'space-between',
      paddingLeft: 0, // approx width of letter 'e'
      marginBottom: 0,// reduced spacing between dropdowns
      paddingTop: 0,
      paddingBottom: 0,
      marginTop: 0,
    },
    pressableItem: {
      paddingLeft: 8, // align inner pressable with the same left padding
    },
    footer: {
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    loadMoreBtn: {
      padding: 10,
      backgroundColor: '#148898',
      borderRadius: 4,
      flexDirection: 'row',
      alignItems: 'center',
      display: 'flex',
      gap: 8,
      justifyContent: 'space-around',
    },
    btnText: {
      color: 'white',
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '600',
    },
  });
}
