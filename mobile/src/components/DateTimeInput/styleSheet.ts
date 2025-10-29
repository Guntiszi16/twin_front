import { StyleSheet} from 'react-native';
import { ITwinTheme} from '@twin-shared';

const useStyles = (theme: ITwinTheme) =>
  StyleSheet.create({
    inputStyle: {
      color: theme.colors.textSecondary,
      textAlign: 'right',
      marginHorizontal: 10,
     },
    container: {
      marginTop: 2,
      flex: 1,
      marginBottom: 2,
      backgroundColor:  theme.colors.background,
      borderRadius: 10,
      marginVertical: 30,
      overflow: 'hidden',
    },
    wrapper: {
      flexDirection: 'row',
      flex: 1
    },
    header: {
      backgroundColor: theme.isDark ? '#444c48' : 'white'
    }
  });

export default useStyles;
