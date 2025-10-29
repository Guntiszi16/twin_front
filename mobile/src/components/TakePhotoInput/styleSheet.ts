import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    container: {},
    btn: {
      width: 70,
      height: 36,
    },
    bg_transparent: {
      backgroundColor: 'transparent',
    },
    fileList: {
      display: 'flex',
      flexDirection: 'row',
      marginTop: 5,
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    fileContainer: {
      width: 200,
      height: 200,
      marginRight: 5,
      borderRadius: 5, 
      backgroundColor: '#cdcdcd', 
    },
    fileImg: {
      width: 200,
      height: 200,
      resizeMode: 'contain',
      borderRadius: 5,
    },
    fileNmae: {
      width: 230,
      marginRight: 5,
      textAlign: 'left',
    },
    errorMessage: {
      marginTop: 8,
    },
    btnContainer: {
      margin: 5,
      borderRadius: 5,
      paddingVertical: 3,
      paddingHorizontal: 15,
    },
    bottomBtnContainer: {
      flexDirection: 'row',
      width: 200,
      justifyContent: 'center',
      alignItems: 'center',
    },
    doneCloseBtnContainer: 
      {flex: 1, justifyContent: 'center', alignItems: 'center'}
    
  });
}
