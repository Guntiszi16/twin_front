import { Flex, InputItem, Picker } from '@ant-design/react-native';
import {
  getTimezoneOffset,
  removeTimezoneOffset
} from '@twin-shared';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useRef } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemeContext } from '../../providers';
import { defaultFontSizeForPicker, defaultInputFieldFontSize, defaultInputFieldMinHeight, formatTimeFromLabels, generateTimePickerData, getManagedInputValue, getManagedTimeValueRange, getMinMaxTimeFromRules, getTimeFormat, getTimeInputColumns } from '../../utility';
import useStyles from './styleSheet';

interface TimeRangeInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  onChangeText?: (component: any, value: any) => void;
}

function parseTime(timeString: string) {
  // First, try parsing as a 12-hour format with AM/PM
  let time = moment(timeString, ['hh:mm A', 'HH:mm']);

  // If parsing failed, fall back to 24-hour format
  if (!time.isValid()) {
    time = moment(timeString, 'HH:mm');
  }
  return time;
}

export const TimeRangeInput = (props: TimeRangeInputProps) => {
  const { theme, allowFontScaling, fontScale } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const insets = useSafeAreaInsets();
  const { data, component, onChange,onChangeText, ...rest } = props;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const backgroundColor = component?.backgroundColor || theme.colors.background;

  const fromTimeRef = useRef<any>();
  const toTimeRef = useRef<any>();

  const timeFormat = useMemo(() => getTimeFormat(component), [component?.time_format, component.use12hours]);
  const cols = useMemo(() => getTimeInputColumns(component), [component?.time_format, component.use12hours]);
  const { minTime, maxTime } = getMinMaxTimeFromRules(component.validation_rules);

  const manageValue_0 = () => getManagedTimeValueRange(data, component, 0);
  const manageValue_1 = () => getManagedTimeValueRange(data, component, 1);
  const manageInputValue_0 = () => getManagedInputValue(data, component, 0, formatValue);
  const manageInputValue_1 = () => getManagedInputValue(data, component, 1, formatValue);

  const pickerData = useMemo(() =>
    generateTimePickerData({
      timeFormat: timeFormat,
      minTime: minTime?.format(timeFormat),
      maxTime: maxTime?.format(timeFormat),
    }),
    [timeFormat, minTime, maxTime]
  );

  const formatValue = (labels: any) => {
    return formatTimeFromLabels(labels, component.use12hours);
  };


  const handleOnChange = (isFromTime: boolean) => (value: any) => {
    const formattedValue = formatValue(value);
    const [oldFrom = '', oldTo = ''] = data[component.comp_id] || [];
    let timeRange = isFromTime
      ? [formattedValue, oldTo]
      : [oldFrom, formattedValue];

  // 🔧 Step 1: If one time is missing, fill it with the selected one
  if (!timeRange[0]) timeRange[0] = formattedValue;
  if (!timeRange[1]) timeRange[1] = formattedValue;

    const isTimeValid =
      parseTime(timeRange[0]).isBefore(parseTime(timeRange[1])) ||
      parseTime(timeRange[0]).isSame(parseTime(timeRange[1]));

    if (isTimeValid) {
      if (timeRange && timeRange.length > 1) {
        timeRange[0] = removeTimezoneOffset(timeRange[0]);
        timeRange[0] += ' ' + getTimezoneOffset();
        timeRange[1] = removeTimezoneOffset(timeRange[1]);
        timeRange[1] += ' ' + getTimezoneOffset();
      }
      onChange(component, timeRange);
    } else {
      let resetTime = formattedValue;
      resetTime = removeTimezoneOffset(resetTime);
      resetTime += ' ' + getTimezoneOffset();

      onChange(component, [resetTime, resetTime]);
    }
  }; 

  useEffect(() => {
    if (data[component.comp_id] && data[component.comp_id].length > 1) {
      let timeRange = [...data[component.comp_id]];
      timeRange[0] = removeTimezoneOffset(timeRange[0]);
      timeRange[0] = timeRange[0] + ' ' + getTimezoneOffset();
      timeRange[1] = removeTimezoneOffset(timeRange[1]);
      timeRange[1] = timeRange[1] + ' ' + getTimezoneOffset();
      onChangeText && onChangeText(component, timeRange);
    }
  }, []);

  return (
    <Flex
      direction="row"
      key={component.comp_id}
      align="center"
      justify="between"
      style={styles.container}>
      <Flex.Item>
        <Pressable onPress={() => fromTimeRef.current?.open()}>
          <InputItem
            editable={false}
            style={[
              styles.inputStyle,
              {
                color:
                  data[component.comp_id] &&
                    data[component.comp_id].length &&
                    data[component.comp_id][0]
                    ? textColor
                    : theme.colors.textSecondary,
                fontSize: defaultInputFieldFontSize * fontScale
              },
            ]}
            last={true}
            type={'text'}
            styles={{
              input: { minHeight: defaultInputFieldMinHeight * fontScale }
            }}
            value={manageInputValue_0()}
            placeholderTextColor={theme.colors.textSecondary}
            onPress={() => fromTimeRef.current?.open()}
            allowFontScaling={allowFontScaling}
          />
        </Pressable>
        <Picker
          ref={fromTimeRef}
          data={pickerData}
          cols={cols}
          onChange={handleOnChange(true)}
          value={manageValue_0()}
          itemHeight={45}
          itemStyle={{ color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale }}
          style={{
            backgroundColor: theme.colors.background,
            marginBottom: insets?.bottom,
          }}
          styles={{
            actionText: { fontSize: defaultFontSizeForPicker * fontScale },
          }}
          format={formatValue} // Use formatValue function to format the display
          {...rest}
        />
      </Flex.Item>
      <View style={styles.space} />
      <Flex.Item>
        <Pressable onPress={() => toTimeRef.current?.open()}>
          <InputItem
            editable={false}
            style={[
              styles.inputStyle,
              {
                color:
                  data[component.comp_id] &&
                    data[component.comp_id].length &&
                    data[component.comp_id][1]
                    ? textColor
                    : theme.colors.textSecondary,
                fontSize: defaultInputFieldFontSize * fontScale
              },
            ]}
            last={true}
            type={'text'}
            styles={{
              input: { minHeight: defaultInputFieldMinHeight * fontScale }
            }}
            value={manageInputValue_1()}
            placeholderTextColor={theme.colors.textSecondary}
            onPress={() => toTimeRef.current?.open()}
            allowFontScaling={allowFontScaling}
          />
        </Pressable>
        <Picker
          ref={toTimeRef}
          data={pickerData}
          cols={cols}
          onChange={handleOnChange(false)}
          value={manageValue_1()}
          itemHeight={45}
          itemStyle={{ color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale }}
          style={{
            backgroundColor: theme.colors.background,
            marginBottom: insets?.bottom,
          }}
          styles={{
            actionText: { fontSize: defaultFontSizeForPicker * fontScale },
          }}
          format={formatValue}
          {...rest}
        />
      </Flex.Item>
    </Flex>
  );
};
