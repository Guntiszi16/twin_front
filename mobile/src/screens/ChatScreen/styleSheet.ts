import {ITwinTheme, hexToRgba} from '@twin-shared';
import {Platform, StyleSheet} from 'react-native';

export default function useStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    container: {
      flex: 1,
      top: Platform.OS === 'android' ? 30 : 0,

    },
    typingIndicator: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'center',
      backgroundColor: hexToRgba(theme.colors.background, 0.05),
    },
    chatContainer: {
      flex: 1,
    },
    blurred: {
      opacity: 0.3, // Add blur effect by reducing opacity
      // You can also add other blur effects here if needed
    },
  });
}
