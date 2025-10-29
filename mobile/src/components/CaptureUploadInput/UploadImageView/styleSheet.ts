import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
   
    iconContainer: {
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingVertical: 4, 
      borderRadius:10,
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
 
  title: {
    fontSize: 18,
    fontWeight: 'bold', 
    marginVertical: 10,
    textAlign:'center' 
  },
 
   textMid: {
    fontSize: 14,
    color: '#fff',
    opacity:0.8,
    marginVertical:5,
    textAlign:'center'
  }
  });
}