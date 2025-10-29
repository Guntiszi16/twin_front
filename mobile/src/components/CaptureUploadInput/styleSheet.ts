import { StyleSheet } from 'react-native';
import { ITwinTheme } from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    container: {},
    btn: {
      width: 70,
      height: 36,
      backgroundColor: theme.colors.primary
    },
    iconContainer: {
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingVertical: 4,
      borderRadius: 10,
    },
    fileList: {
      display: 'flex',
      flexDirection: 'row',
      marginTop: 5,
      justifyContent: 'flex-start',
      alignItems: 'center',
      borderRadius: 5,
      overflow: 'hidden'
    },
    fileImg: {
      width: 50,
      height: 50,
      marginRight: 5,
      borderRadius: 5,
      backgroundColor: 'rgba(0,0,0,0.05)'
    },
    failFileContainer: {
      width: 50,
      height: 50,
      marginRight: 5,
      borderRadius: 5,
      backgroundColor: 'rgba(0,0,0,0.05)',
      padding: 8
    },
    fileImgFail: {
      width: '100%',
      height: '100%',
      marginRight: 5,

    },
    fileNmae: {
      // width: 230,
      marginHorizontal: 5,
      textAlign: 'left',
    },
    errorMessage: {
      marginTop: 8,
    },
    deleteIcomContainer: {
      padding: 6
    },
    containerView: {
      flex: 1,
      marginVertical: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    dropZone: {
      width: '100%',
      padding: 12,
      borderWidth: 1.5,
      borderRadius: 12,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 2,
    },
    innerContent: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconDragging: {
      transform: [{ scale: 2 }],
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      marginVertical: 10,
      textAlign: 'center'
    },
    text: {
      fontSize: 16,
      color: '#fff',
    },
    textMid: {
      fontSize: 14,
      color: '#fff',
      opacity: 0.8,
      marginVertical: 5,
      textAlign: 'center'
    },
    textSmall: {
      fontSize: 12,
      color: '#fff',
      opacity: 0.7,
      textAlign: 'center'
    },
    singleImage: {
      flex:1,
      height: 200,
      borderRadius: 5,
      backgroundColor: '#cdcdcd',
    },
    gridImage: {
      flex:1, 
      height: 100,
      borderRadius: 5,
      backgroundColor: '#cdcdcd'
    },

    fileImgImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'contain',
      borderRadius: 5,
    },
    bg_transparent: {
      backgroundColor: 'transparent',
    },
  });
}