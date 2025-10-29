import React, { useContext, useEffect } from "react";
import { DatePicker } from "antd";
import { defaultFontSize, formatDateTime, convertDateTime, disableTimeFromMinMaxTime, getMinMaxDateFromRules, getMinMaxTimeFromRules } from "../../utility";
import { ThemeContext } from "../../providers";
import styled from "styled-components";
import dayjs from "dayjs";

interface DateTimeInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
  onChangeText? : (component: any, value: any) => void;
}

const StyledDateTimePicker = styled(DatePicker)<{ $fontScale: number }>`
  .ant-picker-input > input {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
  .ant-picker-separator {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
  .ant-picker-suffix {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
  .ant-picker-clear {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
`;

export const DateTimeInput = (props: DateTimeInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange, onChangeText , args, ...rest } = props;

  // Determine time format
  let timeFormat = component?.time_format || "HH:mm";
  if (component.use12hours) {
    timeFormat = timeFormat?.replace("HH", "hh");
    if (!timeFormat.toLowerCase().includes("a")) {
      timeFormat = timeFormat + " A";
    }
  }
  const dateFormat = "YYYY-MM-DD";
  const dateTimeFormat = `${dateFormat} ${timeFormat}`;

    useEffect(() => {
      if (data[component.comp_id] && !data[component.comp_id] .includes("+") && !data[component.comp_id] ?.includes("-") ) { 
        onChangeText && onChangeText(component, formatDateTime(data[component.comp_id], { ...component, format: dateTimeFormat }));
       }
    }, []);

  // Convert value for DatePicker
  let rawValue = data[component.comp_id];
  let value = null;
  if (rawValue) {
    const converted = convertDateTime(rawValue, { ...component, format: dateTimeFormat });
    value = converted && typeof converted === 'object' && typeof converted.isValid === 'function' ? converted : dayjs(converted);
    if (!value.isValid()) value = null;
  }

  // Handle change
  const handleChange = (date: any) => {
    onChange(component, formatDateTime(date, { ...component, format: dateTimeFormat }));
  };

  let minDate, maxDate;
   if (component?.validation_rules) {
    ({ minDate, maxDate } = getMinMaxDateFromRules(component.validation_rules));
  } 

  let minTime, maxTime;
  if (component?.validation_rules) {
    ({ minTime, maxTime } = getMinMaxTimeFromRules(component.validation_rules));
  } 

  return (<>
  <StyledDateTimePicker
      $fontScale={fontScale}
      showTime={{
        format: timeFormat,
        use12Hours: component.use12hours,
      }}
      format={dateTimeFormat}
      placeholder={component.placeholder || "Select date & time"}
      value={value}
      onChange={handleChange}
      {...args}
      {...rest}
      className="h-9"
      popupClassName={theme.isDark ? "dark-theme" : ""}
      popupStyle={{ fontSize: defaultFontSize * fontScale }}
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        border: 0,
      }}
      minDate={minDate}
      maxDate={maxDate}
      disabledDate={(current) => {
        if (minDate && current && current.isBefore(minDate, "day")) return true;
        if (maxDate && current && current.isAfter(maxDate, "day")) return true;
        return false;
      }}
      disabledTime={current => { 
          if (minTime && maxTime) {
            return (disableTimeFromMinMaxTime(minTime,maxTime))
          } 
        // If both minDate and maxDate are on the same day
        if (
          minDate && maxDate && current &&
          current.isSame(minDate, 'day') && current.isSame(maxDate, 'day')
        ) {
          const disabledHours = () => [
            ...Array.from({length: minDate.hour()}, (_, i) => i),
            ...Array.from({length: 24 - (maxDate.hour() + 1)}, (_, i) => maxDate.hour() + 1 + i)
          ];
          const disabledMinutes = (selectedHour) => {
            if (selectedHour === minDate.hour() && selectedHour === maxDate.hour()) {
              // Only allow minutes between min and max
              return [
                ...Array.from({length: minDate.minute()}, (_, i) => i),
                ...Array.from({length: 60 - (maxDate.minute() + 1)}, (_, i) => maxDate.minute() + 1 + i)
              ];
            } else if (selectedHour === minDate.hour()) {
              return Array.from({length: minDate.minute()}, (_, i) => i);
            } else if (selectedHour === maxDate.hour()) {
              return Array.from({length: 60 - (maxDate.minute() + 1)}, (_, i) => maxDate.minute() + 1 + i);
            }
            return [];
          };
          return {
            disabledHours,
            disabledMinutes,
          };
        }
        // Handle minDate (for the minimum day)
        if (minDate && current && current.isSame(minDate, 'day')) {
          const disabledHours = () => Array.from({length: minDate.hour()}, (_, i) => i);
          const disabledMinutes = (selectedHour) =>
            selectedHour === minDate.hour()
              ? Array.from({length: minDate.minute()}, (_, i) => i)
              : [];
          return {
            disabledHours,
            disabledMinutes,
          };
        }
        // Handle maxDate (for the maximum day)
        if (maxDate && current && current.isSame(maxDate, 'day')) {
          const disabledHours = () => Array.from({length: 24 - (maxDate.hour() + 1)}, (_, i) => maxDate.hour() + 1 + i);
          const disabledMinutes = (selectedHour) =>
            selectedHour === maxDate.hour()
              ? Array.from({length: 60 - (maxDate.minute() + 1)}, (_, i) => maxDate.minute() + 1 + i)
              : [];
          return {
            disabledHours,
            disabledMinutes,
          };
        }
        return {};
      }}
    />
    </>
  );
};