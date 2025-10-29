import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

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
      color: 'gray',
    },
    font10: {
      fontSize: 10,
      fontWeight: '400',
      color: theme.colors.textPrimary,
    },
    text: {
      color: theme.colors.textPrimary,
    },
    textAlign: {
      textAlign: 'right',
    },
    flexRow: {
      flexDirection: 'row',
    },
    flexRowWithGap: {
      flexDirection: 'row',
      gap: 20,
    },
    icon: {
      fontSize: 14,
      color: '#888888',
    },
    flightImage: {
      transform: 'rotate(90deg)'
    }
  });
}
