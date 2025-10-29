import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
   roundToggleBtn: {
      width: 40,
      height: 40,
      borderRadius: 20, // Makes it circular
      backgroundColor: '#e6f7ff',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf:'flex-end',
      marginRight: 10  
    }, 

    textInput: {
      flex: 1,
      backgroundColor: 'white',
      color: '#A1865E',
      borderRadius: 10,
    },
    cb_wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
      marginHorizontal: 10,
    },
    switchersChild: {
      alignItems: 'center',
      flexDirection: 'row',
      marginStart: 10,
      gap: 0,
      backgroundColor: theme.colors.tertiary,
      borderRadius: 100,
    },
    errors: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    timer: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      justifyContent: 'flex-start',
      alignItems: 'center',
      backgroundColor: theme.colors.tertiary,
      borderRadius: 10,
      width: '95%',
      flexDirection: 'row',
    },
    timer_text: {
      color: '#A1865E',
      fontSize: 18,
      marginHorizontal: 20,
    },
    flex: {
      flex: 1,
    },
    lottie_view: {
      width: 100,
      height: 100,
    },
    animated_view_1: {
      width: '100%',
      borderRadius: 10,
    },
    text_input: {
      paddingVertical: 10,
      backgroundColor: theme.colors.background,
      color: theme.colors.textPrimary,
      borderRadius: 10,
    },
    pressable: {
      borderRadius: 100,
      marginHorizontal: 0,
      paddingVertical: 12,
      paddingHorizontal: 12,
    },
    pressableMic: {
      borderRadius: 40,
      marginHorizontal: 0,
      paddingVertical: 12,
      paddingHorizontal: 12,
      marginLeft: 10,
      backgroundColor: theme.colors.tertiary,
    },
    pulse_circle: {
      position: 'absolute',
      top: 4.5,
      left: 4.5,
    },
    animated_view_2: {
      position: 'absolute',
      right: 0,
      padding: 10,
      backgroundColor: theme.colors.tertiary,
      borderRadius: 10,
    },
    animated_container: {
      position: 'relative',
    },
    animated_text: {
      color: theme.colors.textPrimary,
    },
    animated_view: {
      position: 'absolute',
      bottom: -30,
      right: 5,
    },
  });
}
