import React, { useContext, useEffect, useMemo } from "react";
import { TimePicker } from "antd";
import { defaultFontSize, disableTimeFromMinMaxTime, formatDateTime, getMinMaxTimeFromRules } from "../../utility";
import { getTimezoneOffset, removeTimezoneOffset } from "@twin-shared";
import dayjs from "dayjs";
import { ThemeContext } from "../../providers";
import styled from "styled-components";
import moment from "moment";

interface TimeInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
  onChangeText?: (component: any, value: any) => void;
}

const StyledTimePicker = styled(TimePicker)<{ $fontScale: number }>`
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

export const TimeInput = (props: TimeInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange, onChangeText, args, ...rest } = props;
  let timeFormat = component?.time_format || "HH:mm";
  if (component.use12hours) {
    timeFormat = timeFormat.replace("HH", "hh");
    if (!component?.time_format?.toLowerCase().includes("a")) {
      timeFormat = timeFormat.toLowerCase() + " A";
    }
  }
   

  useEffect(() => {
    const rawValue = data?.[component?.comp_id];

    if (rawValue) {
      const localTime = moment(removeTimezoneOffset(rawValue), 'HH:mm:ss');

      if (localTime.isValid()) {
        const formatted = localTime.format('HH:mm:ss Z');
        onChangeText?.(component, formatted);
      }
    }
  }, []);

  const convertTimeValue = (timeValue: string | null) => {
    if (!timeValue) return null;
    try {
      if (component.use12hours) {
        if (
          timeValue.toLowerCase().includes("a") ||
          timeValue.toLowerCase().includes("p")
        ) {
          return dayjs(timeValue, ["hh:mm:ss A", "hh:mm A"]).format(
            "hh:mm:ss A"
          );
        }
        return dayjs(timeValue, [
          "HH:mm:ss",
          "HH:mm",
          "hh:mm:ss A",
          "hh:mm A",
        ]).format("hh:mm:ss A");
      } else {
        // Convert 12-hour format with AM/PM to 24-hour format
        return dayjs(timeValue, [
          "hh:mm:ss A",
          "hh:mm A",
          "HH:mm:ss",
          "HH:mm",
        ]).format("HH:mm:ss");
      }
    } catch (error) {
      return null;
    }
  };

  const handleOnChange = (value: any) => {
    if (!value) {
      onChange(component, null);
      return;
    }

    const formattedTime = dayjs(value).isValid()
      ? dayjs(value).format('HH:mm:ss Z')
      : null;

    onChange(component, formattedTime);
  };

  const manageValue = () => {
    let dataValue = data[component.comp_id];
    if (!dataValue) {
      return null;
    }
    try {
      dataValue = removeTimezoneOffset(dataValue);
      if (!dataValue) {
        return null;
      }
      const convertedTime = convertTimeValue(dataValue);
      if (!convertedTime) {
        return null;
      }
      // return dayjs(convertedTime, timeFormat);
      return dayjs(convertedTime, 'HH:mm:ss');
    } catch (error) {
      console.error("Error parsing time value:", error);
      return null;
    }
  };

  const isMobile = useMemo(() => {
    return window.innerWidth < 640;
  }, [window.innerWidth]);

  let minTime, maxTime;
  if (component?.validation_rules) {
    ({ minTime, maxTime } = getMinMaxTimeFromRules(component.validation_rules));
  } 
  return (<>
    <StyledTimePicker
      $fontScale={fontScale}
      placeholder={component.placeholder}
      value={manageValue()}
      onChange={(time) => handleOnChange(time)}
      format={timeFormat}
      {...args}
      {...rest}
      getPopupContainer={(triggerNode) => isMobile ? triggerNode.parentElement : document.body}
      onTouchStart={(e) => e.stopPropagation()}
      use12Hours={component.use12hours}
      className="h-9"
      popupClassName={theme.isDark ? "dark-theme" : ""}
      popupStyle={{ fontSize: defaultFontSize * fontScale }}
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        border: 0,
        zIndex: 9999,
      }}
      zIndexPopup={9999999}
      disabledTime={current => {
        return (disableTimeFromMinMaxTime(minTime, maxTime))
      }}
    />
  </>
  );
};
