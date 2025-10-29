import React, { useContext, useEffect } from "react";
import { TimePicker } from "antd";
import { convertDateTime, defaultFontSize, disableTimeFromMinMaxTime, formatDateTime, getMinMaxTimeFromRules } from "../../utility";
import { getTimezoneOffset, removeTimezoneOffset } from "@twin-shared";
import { ThemeContext } from "../../providers";
import styled from "styled-components";
import dayjs from "dayjs";

interface TimeRangeInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
  onChangeText?: (component: any, value: any) => void;
}

const { RangePicker } = TimePicker;
const StyledRangePicker = styled(RangePicker)<{ $fontScale: number }>`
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

export const TimeRangeInput = (props: TimeRangeInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange,onChangeText, args, ...rest } = props;
  const [from = "", to = ""] = data[component.comp_id] || [];
  let timeFormat = "" + component?.time_format;
  if (component.use12hours) {
    timeFormat = timeFormat?.replace("HH", "hh");
    if (!timeFormat?.toLowerCase().includes("a")) {
      timeFormat = timeFormat.toLowerCase() + " A";
    }
  }

  useEffect(() => {
    if (data[component.comp_id] && data[component.comp_id].length > 1) {
      let timeRange = [...data[component.comp_id]];
      timeRange[0] = removeTimezoneOffset(timeRange[0]);
      timeRange[0] = timeRange[0] + " " + getTimezoneOffset();
      timeRange[1] = removeTimezoneOffset(timeRange[1]);
      timeRange[1] = timeRange[1] + " " + getTimezoneOffset();
     onChangeText && onChangeText(component, timeRange);
    }
  }, []);

  const manageValue = () => {
    if (data[component.comp_id] && data[component.comp_id].length > 1) {
      let timeRange = [...data[component.comp_id]];
      if (timeRange[0] && timeRange[1]) {
        timeRange[0] = removeTimezoneOffset(timeRange[0]);
        timeRange[0] = timeRange[0] + " " + getTimezoneOffset();
        timeRange[1] = removeTimezoneOffset(timeRange[1]);
        timeRange[1] = timeRange[1] + " " + getTimezoneOffset();
        return convertDateTime(timeRange, component);
      }
    }
    return data[component.comp_id];
  };

  const handleOnChange = (time: any) => {
    console.log("timetimetimetime" + time);
    let timeRange = [...formatDateTime(time, component)];
    if (timeRange && timeRange.length > 1) {
      timeRange[0] = removeTimezoneOffset(timeRange[0]);
      timeRange[0] = timeRange[0] + " " + getTimezoneOffset();

      timeRange[1] = removeTimezoneOffset(timeRange[1]);
      timeRange[1] = timeRange[1] + " " + getTimezoneOffset();
    }
    onChange(component, timeRange);
  };
  
  let minTime, maxTime;
  if (component?.validation_rules) {
    ({ minTime, maxTime } = component.validation_rules && getMinMaxTimeFromRules(component.validation_rules));
  } 
  
  return (<>
    <StyledRangePicker
      $fontScale={fontScale}
      placeholder={component.placeholder}
      value={manageValue()}
      onChange={handleOnChange}
      format={timeFormat}
      {...args}
      {...rest}
      use12Hours={component.use12hours}
      className="h-9"
      popupClassName={theme.isDark ? "dark-theme dark-theme-for-edge" : ""}
      popupStyle={{fontSize: defaultFontSize * fontScale}}
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        border: 0,
      }}
      disabledTime={current => { 
         return (disableTimeFromMinMaxTime(minTime, maxTime))
      }}
    />
    </>
  );
};
