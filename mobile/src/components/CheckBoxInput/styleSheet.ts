import {StyleSheet} from 'react-native';
import {ITwinTheme} from '@twin-shared';

export default function getStyles(theme: ITwinTheme): any {
  return StyleSheet.create({
  inputStyle: {},
  container: {},
  checkbox: {
    backgroundColor: 'white',
    borderColor:  theme?.colors?.primary,
    borderWidth:1,  
   },
  checkbox_inner: {
    backgroundColor: theme?.colors?.primary,
    borderColor:   theme?.colors?.primary,
   },
  checkbox_checked: {
    backgroundColor: theme?.colors?.primary,
    borderColor:  theme?.colors?.primary, 
    },
    checkbox_label: {
      color: theme?.colors.textPrimary
  }
  });
}

