import {StyleSheet} from 'react-native';
import {ITwinTheme, ThemeName} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    inputStyle: {},
    container: {
      justifyContent: 'space-between',
    },
    flexcontainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    font14: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.colors.textPrimary,
    },
    font12: {
      fontSize: 12,
      fontWeight: '400',
      color: theme.colors.textSecondary,
    },
    font10: {
      fontSize: 10,
      fontWeight: '400',
      color: theme.colors.textPrimary,
    },
    subject: {
      fontSize: 12,
      fontWeight: '600',
      color: theme.colors.textPrimary,
    },
    info: {
      fontSize: 10,
      fontWeight: '400',
      maxWidth: 150,
      color: 'gray',
    },
    rating: {
      backgroundColor: '#888888',
      paddingHorizontal: 5,
      paddingVertical: 2,
      color: 'white',
      borderRadius: 3,
    },
    photo: {
      width: 120,
      height: 90,
      resizeMode: 'cover',
    },
    summaryRating: {
      backgroundColor: 'rgb(107 114 128)', //gray-500
      paddingHorizontal: 4,
      paddingVertical: 1,
      color: 'white',
      fontSize: 10,
      borderRadius: 3,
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
    extraInfoModalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      left: 0,
      right: 0,
    },
    safeView: {
      backgroundColor: theme.isDark ? '#444c48' : 'white',
    },
    flexRowWithGap: {
      flexDirection: 'row',
      gap: 10,
    },
    textRight: {
      textAlign: 'right',
    },
    textBaseLine: {
      alignItems: 'baseline',
    },
    textCenter: {
      justifyContent: 'center',
    },
    textJustify: {
      justifyContent: 'space-between',
    },
    summaryHeader: {
      flexDirection: 'row',
      gap: 5,
      flexGrow: 1,
    },
    hotelName: {
      fontSize: 14,
      color: 'gray',
    },
    hotelRoomView: {
      flexGrow: 1,
      paddingRight: 5,
    },
    hotelRoomSubView: {
      flexDirection: 'row',
      paddingBottom: 5,
      justifyContent: 'space-between',
    },
    flex: {
      flexGrow: 1,
    },
    trunTextView: {
      maxWidth: 90,
    },
    textView: {
      maxWidth: 120,
    },
    modalSubView: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    extraInfo: {
      maxHeight: 300,
    },
    textLocation: {
      fontSize: 13,
      maxWidth: 120,
    },
  });
}
