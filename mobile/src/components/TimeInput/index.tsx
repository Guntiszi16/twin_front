import { List, Picker } from '@ant-design/react-native';
import {
  getTimezoneOffset,
  removeTimezoneOffset,
} from '@twin-shared';
import React, { useContext, useEffect, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemeContext } from '../../providers';
import { defaultFontSizeForPicker, formatTimeFromLabels, generateTimePickerData, getManagedTimeValue, getMinMaxTimeFromRules, getTimeFormat, getTimeInputColumns } from '../../utility';
import useStyles from './styleSheet';
 import moment from 'moment';
  
interface TimeInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  onChangeText?: (component: any, value: any) => void;
}

export const TimeInput = (props: TimeInputProps) => {
  const {theme, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange, onChangeText,...rest} = props;
  const textColor = data[component.comp_id]
    ? component?.textColor || theme.colors.textPrimary
    : theme.colors.textSecondary;
  const backgroundColor = component?.backgroundColor || theme.colors.background;

  const insets = useSafeAreaInsets();
  const scaledFontSize = useMemo(() => defaultFontSizeForPicker / fontScale, [fontScale])
  
  const timeFormat = useMemo(() => getTimeFormat(component), [component?.time_format, component.use12hours]);
  const cols = useMemo(() => getTimeInputColumns(component), [component?.time_format, component.use12hours]);
  const {minTime, maxTime} = getMinMaxTimeFromRules(component.validation_rules);
   const FORMAT_FOR_BE='HH:mm:ss';
  const pickerData = useMemo(() =>
    generateTimePickerData({
      timeFormat: timeFormat,
      minTime: minTime?.format('HH:mm:ss'),
      maxTime: maxTime?.format('HH:mm:ss'),
    }),
    [timeFormat, minTime, maxTime]
  );

  const handleOnChange = (value: any) => {
    value = removeTimezoneOffset(value);
    if (component.use12hours) {
      let timeValue = value.join(':');
      timeValue = timeValue.replace(':AM', ' AM');
      timeValue = timeValue.replace(':PM', ' PM');
      timeValue = timeValue + ' ' + getTimezoneOffset();
      onChange(component, timeValue);
    } else {
      onChange(component, value.join(':') + ' ' + getTimezoneOffset());
    }
  };

  const formatValue = (labels: any) => formatTimeFromLabels(labels, component.use12hours);
  const manageValue = () => getManagedTimeValue(data, component);
 

  useEffect(() => {
    if (data[component.comp_id]) {
      let value = removeTimezoneOffset(data[component.comp_id]);
      onChangeText && onChangeText(component, moment(value, 'HH:mm:ss').format(FORMAT_FOR_BE) + ' ' + getTimezoneOffset());
    }
  }, []);

  return (
    <Picker
      data={pickerData}
      cols={cols}
      value={manageValue()}
      onChange={handleOnChange}
      {...rest}
      itemHeight={45}
      itemStyle={{color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale }}
      style={{
        backgroundColor: theme.colors.background,
        marginBottom: insets?.bottom,
      }}
      styles={{
        actionText: { fontSize: defaultFontSizeForPicker * fontScale },
      }}
      format={formatValue} // Use formatValue function to format the display
      extra={component.placeholder?.toString()}>
       <List.Item
        style={[styles.container, {backgroundColor}]}
        styles={{Extra: {color: textColor}, Line: {borderBottomWidth: 0}}}
      />
    </Picker>
  );
};
