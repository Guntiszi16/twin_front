import {Button, WingBlank} from '@ant-design/react-native';
import React, {useContext} from 'react';
import {AppText} from '../AppText';
import {fontSize} from '../../utility';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface RadioButtonInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
}

export const RadioButtonInput = (props: RadioButtonInputProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange, ...rest} = props;
  return (
    <WingBlank style={styles.container} key={component.comp_id}>
      {component.options.map((option: any, index: number) => (
        <Button
          key={`radio-option-${index}`}
          size="large"
          onPress={() => onChange(component, option.value)}
          type={data[component.comp_id] === option.value ? 'ghost' : undefined}
          style={{
            backgroundColor: theme.colors.background,
            borderColor:
              data[component.comp_id] === option.value ? '#148898' : 'lightgray',
            borderTopLeftRadius: index === 0 ? 6 : 0,
            borderBottomLeftRadius: index === 0 ? 6 : 0,
            borderTopRightRadius:
              index === component.options.length - 1 ? 6 : 0,
            borderBottomRightRadius:
              index === component.options.length - 1 ? 6 : 0,
          }}>
          <AppText
            numberOfLines={1} 
            ellipsizeMode="tail"
            style={{
              ...styles.radioText,
              opacity: data[component.comp_id] === option.value ? 1 : 0.5,
              color:
                data[component.comp_id] === option.value
                  ? theme.colors.textPrimary
                  : theme.colors.textPrimary,
              fontSize,
              overflow: 'hidden'
            }}>
            {option.label}
          </AppText>
        </Button>
      ))}
    </WingBlank>
  );
};
