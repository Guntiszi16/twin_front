import {StyleSheet} from 'react-native';
import {ITwinTheme, ThemeName} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 10,
    },
    icon: {
      borderRadius: 5,
      color: 'gray',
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

      backgroundColor: 'transparent',
      padding: 5,
      borderRadius: 5,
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
      top: 0,
      right: 60,
    },
    flexRow: {
      flexDirection: 'row',
    },
    extraInfoSubView: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    notifiactionItem: {
      paddingTop: 2,
      paddingBottom: 2,
      borderRadius: 16,
      backgroundColor: theme.colors.tertiary,
      paddingLeft: 10,
      paddingRight: 10,
    },
    notificationHeader: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: 50,
    },
    font14: {
      fontSize: 14,
      fontWeight: '600',
    },
    notificationButtonContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    notificationHeaderPanel: {
      width: '85%',
      marginLeft: 4,
    },
    notificationHeaderMessageTitle: {
      color: theme.colors.textPrimary,
    },
    notificationHeaderMessageBody: {
      overflow: 'hidden',
      width: '100%',
      color: theme.colors.textSecondary,
    },
    notificationBodyMessageBody: {
      textAlign: 'justify',
      color: theme.colors.textSecondary,
    },
    notificationBodyActionPanel: {
      marginBottom: 4,
      marginTop: 4,
      gap: 8,
    },
    notificationImage: {
      width: 28,
      height: 28,
      borderRadius: 9999,
    },
    notificationExpandIconPanel: {
      display: 'flex',
      top: 0,
    },
    notificationExpandIcon: {
      width: 12,
      height: 12,
    },
    notificationCountPanel: {
      position: 'absolute',
      display: 'flex',
      height: 25,
      right: 10,
      top: 8,
    },
    notificationCountContainer: {
      position: 'relative',
      display: 'flex',
      borderRadius: 9999,
      height: 13,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgb(239 68 68)',
    },
    notificationCountText: {
      fontSize: 9,
      color: 'white',
    },
  });
}
