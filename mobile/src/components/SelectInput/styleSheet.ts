import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    button: {
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'row',
      minHeight: 44,
      zIndex: 1,
      backgroundColor: theme.colors.background,
      borderRadius: 10,
      paddingLeft: 5,
      paddingRight: 5,
      margin: 2,
    },
    buttonText: {
      flex: 1,
      display: 'flex',
    },
    icon: {
      fontSize:16
    },
    dropdown: {
      position: 'absolute',
      backgroundColor: theme.colors.background,
      width: '100%',
      shadowColor: '#000000',
      shadowRadius: 4,
      shadowOffset: {height: 4, width: 0},
      shadowOpacity: 0.4,
      elevation: 12,
    },
    overlay: {
      height: '100%',
    },
    item: {
      paddingHorizontal: 10,
      paddingVertical: 10,
      minHeight: 40,
      justifyContent:'center'
    },
    pressableView: {
      flex: 1,
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      rowGap: 5,
      marginTop: 4,
      marginBottom: 4,
    },
    pressableButton: {
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.background,
      borderRadius: 5,
      display: 'flex',
      alignItems: 'center',
      marginRight: 5,
    },
    pressableText: {
      color: 'grey',
      paddingLeft: 3,
      paddingRight: 3,
    },
    touchableView: {
      flex: 1,
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      rowGap: 10,
    },
  });
}
