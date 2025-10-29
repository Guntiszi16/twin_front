import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 1,
      borderRadius: 10,
      overflow: 'hidden',
      backgroundColor: theme.colors.background,
      alignSelf: 'flex-start', // This makes the View wrap its content
    },
    button: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.surface,
      padding: 7,
      justifyContent: 'center',
      alignItems: 'center',
    },

    buttonDisabled: {
      borderWidth: 1,
      borderRightWidth: 0,
      borderLeftWidth: 0,
      borderRightColor: 'lightgrey',
      borderLeftColor: theme.colors.surface,
    },
    buttonText: {
      fontSize: 20,
      color: theme.colors.textPrimary,
      height:'100%',
      textAlign:'center' 
    },
    input: {
      minWidth: 40,
      paddingHorizontal: 3,
      textAlign: 'center',
      backgroundColor: 'transparent',
      fontSize: 18,
    },
    btnContainer: {
      minWidth: 34,
    },
  });
}
