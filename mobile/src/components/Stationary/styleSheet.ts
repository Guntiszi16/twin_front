import {StyleSheet} from 'react-native';
import {ITwinTheme, ThemeName} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 10,
      paddingLeft: 8, // approx width of letter 'e'
    },
    icon: {
      borderRadius: 5,
      // backgroundColor: '#333',
      color: 'white',
      width: 50,
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    shadow: {
      // iOS shadow properties
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      // Android shadow property
      elevation: 5,

      backgroundColor: theme.colors.background,
      padding: 5,
      // Rounded corners (keep top-left unrounded)
      borderTopLeftRadius: 0,
      borderTopRightRadius: 20,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      paddingTop: 20,
      paddingBottom: 20,
    },
    contentContainer: {
      paddingTop: 10,
      paddingLeft: 8, // Add left padding - width of letter 'e' in "Remove"
      paddingRight: 8, // Add right padding for balance
      paddingBottom: 0, // Match bottom spacing
    },
    modalOverlay: {
      flex: 1,
    },
    extraInfoModalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      left: 0,
      right: 0,
    },
    modalView: {
      borderRadius: 10,
      backgroundColor: theme.isDark ? '#444c48' : 'white',
      paddingTop: 5,
      paddingLeft: 15,
      paddingRight: 15,
      paddingBottom: 15,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
    },
    modalText: {
      marginBottom: 15,
      textAlign: 'center',
    },
    flexStart: {
      justifyContent: 'flex-start',
    },
    flexEnd: {
      justifyContent: 'flex-end',
    },
    position: {
      top: 0,
      left: 3,
    },
    positionStyle: {
      position: 'absolute',
      zIndex: 1000,
    },
    flexRow: {
      flexDirection: 'row'
    },
    extraInfoSubView: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    }
  });
}
