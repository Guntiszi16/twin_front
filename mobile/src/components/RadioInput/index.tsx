import {Radio} from '@ant-design/react-native';
import React, {useContext} from 'react';
import {AppText} from '../AppText';
import {fontSize} from '../../utility';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface RadioInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
}

export const RadioInput = (props: RadioInputProps) => {
  const {theme, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange, ...rest} = props;
  const bgColor = (option: any) =>
    data[component.comp_id] == option.value ? '#e6e6e6' : '#fff';

  return (
    <Radio.Group
      onChange={e => onChange(component, e.target.value)}
      value={data[component.comp_id]}
      style={styles.container}>
      {component.options.map((option: any,index: number) => ( 
        <Radio
        key={component.comp_id+'radio'+index}
          styles={{
            checkbox_inner_after: styles.inner,
            checkbox: {
              backgroundColor: bgColor(option),
              transform: [{ scale: 1 * fontScale }]
            },
          }}
          value={option.value}>
          <AppText style={{color: theme.colors.textPrimary, fontSize}}>
            {option.label}
          </AppText>
        </Radio>
      ))}
    </Radio.Group>
  );
};
