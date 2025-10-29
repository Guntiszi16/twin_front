import React, {useContext} from 'react';
import {Checkbox} from '@ant-design/react-native';
import {ThemeContext} from '../../providers';
import useStyles from './styleSheet';

interface CheckBoxInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

export const CheckBoxInput = (props: CheckBoxInputProps) => {
  const {data, component, onChange, args, ...rest} = props;
  const {theme, fontScale} = useContext(ThemeContext);   
  const styles = useStyles(theme);

  return (<Checkbox
    styles={{
      checkbox:{...styles.checkbox,  transform: [{ scale: 1 * fontScale }]},
      checkbox_inner: styles.checkbox_inner,
      checkbox_checked: styles.checkbox_checked,
      checkbox_label: styles.checkbox_label
    }}
    defaultChecked={component.default_value}
    checked={data[component.comp_id] ?? component.default_value}
    onChange={(e: any) => { 
      onChange(component, e?.target?.checked)
    }}
    {...args}
    {...rest} >
    {component.label_position === 'right' && component.label}
  </Checkbox>)
};
