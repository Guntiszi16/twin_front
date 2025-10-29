import { DatePicker, InputItem, Picker } from '@ant-design/react-native';
import {
  removeTimezoneOffset
} from "@twin-shared";
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useRef } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemeContext } from '../../providers';
import {
  defaultFontSizeForPicker,
  defaultInputFieldFontSize,
  defaultInputFieldMinHeight,
  generateTimePickerData,
  getMinMaxDateFromRules,
  getMinMaxTimeFromRules,
  getTimeFormat, getTimeInputColumns
} from '../../utility';
 import useStyles from './styleSheet';

interface DateTimeViewProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  onChangeText: (component: any, value: any) => void;
}

export const DateTimeView = ({ data, component, onChange,onChangeText }: DateTimeViewProps) => {
  const DEFAULT_DATE_TITLE = 'Select Date';
  const DEFAULT_TIME_TITLE = 'Select Time';
  const { theme, fontScale, allowFontScaling } = useContext(ThemeContext);
  const styles = useStyles(theme);

  const dateRef = useRef<any>();
  const timeRef = useRef<any>();
  const insets = useSafeAreaInsets();


  // Determine the date format based on granularity
  let dateFormat = 'YYYY-MM-DD';
  const timeFormat = useMemo(() => getTimeFormat(component), [component?.time_format, component.use12hours]);
  const FORMAT_FOR_BE = 'YYYY-MM-DDTHH:mm:ss Z';

  const formatDate = (date: any) => moment(date).format(dateFormat);
  const formatTime = (date: any) => moment(date).format(timeFormat);
  const scaledFontSize = useMemo(() => defaultFontSizeForPicker / fontScale, [fontScale]);

  const [selectedDate, setSelectedDate] = React.useState(formatDate(data[component.comp_id]));
  const textColor = component?.textColor || theme.colors.textPrimary;
  const cols = useMemo(() => getTimeInputColumns(component), [component?.time_format, component.use12hours]);
  const { minDate, maxDate } = getMinMaxDateFromRules(component.validation_rules);
  const { minTime, maxTime } = getMinMaxTimeFromRules(component.validation_rules);

  // Handle date change
  const handleDateChange = (value: any) => {
    const selected = moment(value).startOf('day');
    setSelectedDate(selected.format(dateFormat));
 
    setTimeout(() => timeRef?.current?.open(), 100);
  };

  useEffect(() => {
    if (data[component.comp_id]) {
    let value=data[component.comp_id];
    if (!value.includes("+") && !value?.includes("-")) {
        const momentObj = moment(data[component.comp_id], 'YYYY-MM-DDTHH:mm:ss');
        if (!momentObj.isValid()) {
          return data[component.comp_id];
        }
        onChangeText && onChangeText(component, momentObj.format(FORMAT_FOR_BE)); 
      }
    }
  }, []);

  const manageDateTimeValue = (value: any) => {
    if (!value) return;
    const fullFormat = `${dateFormat} ${timeFormat}`;
    return moment(value, FORMAT_FOR_BE).format(fullFormat);
  }
  // Handle time change
  const handleTimeChange = (value: any[]) => {
    const cleanedTime = removeTimezoneOffset(value.join(':'));
    const finalTime = component.use12hours
      ? cleanedTime.replace(':AM', ' AM').replace(':PM', ' PM')
      : cleanedTime;

    // Combine date and time into a single datetime string
    const fullDateTimeString = `${selectedDate} ${finalTime}`;
    const fullFormat = `${dateFormat} ${timeFormat} Z`;
    const momentObj = moment(fullDateTimeString, fullFormat);

    if (!momentObj.isValid()) {
      Alert.alert(`${fullDateTimeString} Error`, 'Invalid date or time');
      return;
    }
    const finalDateObject = momentObj.format(FORMAT_FOR_BE);
    // Propagate the combined datetime
    onChange(component, finalDateObject);
  };



  const getTimeString = (m: moment.Moment) => m.format('HH:mm:ss');

  // Compute dynamic min/max time based on selectedDate
  const getDynamicMinMaxTime = () => {
    // If minTime/maxTime are set, use them
    if (minTime && maxTime) {
      return {
        min: minTime.format('HH:mm:ss'),
        max: maxTime.format('HH:mm:ss'),
      };
    }

    // If minDate/maxDate are set, use their time part based on selectedDate
    if (minDate && maxDate) {
      const selected = moment(selectedDate, dateFormat);

      if (selected.isSame(minDate, 'day')) {
        // On minDate, min time is minDate's time, max is end of day
        return {
          min: getTimeString(minDate),
          max: '23:59:59',
        };
      }
      if (selected.isSame(maxDate, 'day')) {
        // On maxDate, min is start of day, max is maxDate's time
        return {
          min: '00:00:00',
          max: getTimeString(maxDate),
        };
      }
      // For other days, full day range
      return {
        min: '00:00:00',
        max: '23:59:59',
      };
    }

    // Default fallback
    return {
      min: '00:00:00',
      max: '23:59:59',
    };
  };
  const dynamicTimeRange = getDynamicMinMaxTime();

  const newPickerData = useMemo(() =>
    generateTimePickerData({
      timeFormat: timeFormat,
      minTime: dynamicTimeRange.min,
      maxTime: dynamicTimeRange.max,
    }),
    [timeFormat, dynamicTimeRange.min, dynamicTimeRange.max]
  );

const selectedMoment = data[component.comp_id] && moment(data[component.comp_id], FORMAT_FOR_BE).isValid()
  ? moment(data[component.comp_id], FORMAT_FOR_BE)
  : null;

const selectedTimeValue = selectedMoment
  ? selectedMoment.format(timeFormat).split(/[: ]/)
  : [];


  return (<View style={styles.wrapper}>
    <Pressable
      style={styles.container}
      onPress={() => dateRef.current?.open()}
    >
      <InputItem
        textAlign="right"
        style={[
          styles.inputStyle,
          data[component.comp_id]
            ? { color: textColor }
            : { color: theme.colors.textSecondary },
          { fontSize: defaultInputFieldFontSize * fontScale }
        ]}
        styles={{
          input: { minHeight: defaultInputFieldMinHeight * fontScale },
          container: {
            borderBottomWidth: 0,
            borderBottomColor: 'transparent',
            backgroundColor: 'transparent',
            paddingLeft: 0,
            paddingRight: 0,
            overflow: 'hidden'
          },
        }}
        editable={false}
        onPress={() => dateRef.current?.open()} 
        value={ manageDateTimeValue(data[component.comp_id]) }
        placeholder={component.placeholder}
        placeholderTextColor="#ccc"
        allowFontScaling={allowFontScaling}
      />
    </Pressable>
    <Picker
      ref={timeRef}
      data={newPickerData}
      cols={cols}
      value={selectedTimeValue} 
      onChange={handleTimeChange}
      itemStyle={{ color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale }}
      styles={{
        header: styles.header,
        okText: theme.isDark ? { color: theme.colors.textPrimary } : {},
        dismissText: theme.isDark ? { color: theme.colors.textPrimary } : {},
        actionText: { fontSize: defaultFontSizeForPicker * fontScale },
        container: { backgroundColor: theme.colors.background },
        wheelWrapper: { backgroundColor: theme.colors.background }
      }}
      style={{
        backgroundColor: theme.colors.background,
        marginBottom: insets?.bottom,
      }}
      format={labels => labels.join(':')}
      extra={component.placeholder}
    />

    <DatePicker
      ref={dateRef}
      value={component.comp_id && moment(data[component.comp_id]).isValid() ? moment(data[component.comp_id]) : moment()}
      onChange={handleDateChange}
      format={dateFormat}
      title={DEFAULT_DATE_TITLE}
      okText="Next"
      minDate={minDate ? minDate.toDate() : undefined}
      maxDate={maxDate ? maxDate.toDate() : undefined}
      precision={component.granularity}
      itemStyle={{ color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale }}
      styles={{
        header: styles.header,
        okText: theme.isDark ? { color: theme.colors.textPrimary } : {},
        dismissText: theme.isDark ? { color: theme.colors.textPrimary } : {},
        actionText: { fontSize: defaultFontSizeForPicker * fontScale },
        container: { backgroundColor: theme.colors.background },
        wheelWrapper: { backgroundColor: theme.colors.background }
      }}
      style={{
        backgroundColor: theme.colors.background,
        marginBottom: insets?.bottom,
      }}
    />
  </View>
  );
};