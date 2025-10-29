import {  StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    yLabelContainer: {
      width: 25,
      alignItems: 'center',
      height: '100%',
      position: 'absolute',
      justifyContent: 'center',
    },
    yLabel: {
      fontSize: 15,
      color: 'black',
      padding: 4, 
      transform: [{rotate: '270deg'}], // Rotate text vertically
      textAlign: 'center',
    },
    xLabel: {
      fontSize: 15,
      color: 'black',
      padding: 4,
      textAlign: 'center',
    },
    chartTitle: {
      padding:5,
      fontSize: 20, 
      color: 'black',
      backgroundColor: 'white',
      marginTop:5, 
      textAlign: 'center',
    },
    chartContainer: {
      backgroundColor: 'white',
      marginTop: 5,
      paddingBottom:10, 
    } 
  });
}
