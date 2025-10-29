import React, {useContext} from 'react';
import {View} from 'react-native';
import {YourStepper} from '../YourStepper';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface NumberInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  args?: any;
}

export const NumberInput = (props: NumberInputProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange, args, ...rest} = props;

  return (
    <View style={styles.container}>
      <YourStepper
        min={component.validation_rules?.min ?? -Number.MAX_SAFE_INTEGER}        
        max={component.validation_rules?.max ?? Number.MAX_SAFE_INTEGER}
        step={component.step ? component.step : 1}
        defaultValue={data[component.comp_id] ?? undefined}
        args={args}
        data={data}
        {...rest}
        component={component}
        onChange={(value: any) => onChange(component, value)}
      />
    </View>
  );
};
