import {Dimensions, StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
    pieContainer: {
      width: Dimensions.get('window').width*0.8,
      height: Dimensions.get('window').width * 0.8, 
    },
     legend: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center'},
    legendItemContainer: {
      flexDirection: 'row',
      padding: 5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    legendItemCanvas: {
      height: 12,
      width: 12,
      marginRight: 2,
    },
    chartTitle: {
      padding:5,
      fontSize: 20, 
      color: 'black',
      backgroundColor: 'white',
      marginTop:5, 
      textAlign: 'center',
      marginBottom:5,
    },
    chartContainer: {
      backgroundColor: 'white',
      marginTop: 5,
      paddingBottom: 20, 
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 10,
     } 
  });
}
