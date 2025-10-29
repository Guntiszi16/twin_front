import React, { useContext, useEffect } from "react";
import { DatePicker } from "antd";
import { convertDateTime, defaultFontSize, formatDateTime, getDateFormat, getMinMaxDateFromRules } from "../../utility";
import { ThemeContext } from "../../providers";
import styled from "styled-components";
import dayjs from "dayjs";
import moment from "moment";

interface DateInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
  onChangeText?: (component: any, value: any) => void;
}

const StyledDatePicker = styled(DatePicker)<{ $fontScale: number }>`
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

export const DateInput = (props: DateInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange, onChangeText, args, ...rest } = props;
  
 
  let minDate, maxDate;
  if (component?.validation_rules) {
    ({ minDate, maxDate } = component?.validation_rules && getMinMaxDateFromRules(component?.validation_rules));
  } 
 
  const dateFormat = getDateFormat(component);

  useEffect(() => {
    const rawValue = data[component.comp_id];
    if (rawValue && moment(rawValue).isValid()) {
      onChangeText && onChangeText(component, moment(rawValue).format(dateFormat));

    }
  }, []);  
  
  const valueDate = data[component.comp_id] && dayjs(moment(data[component.comp_id], dateFormat).toDate())

  return (<>
    <StyledDatePicker
      $fontScale={fontScale}
      picker={component.granularity === "day" ? "date" : component.granularity}
      placeholder={component.placeholder}
      minDate={minDate}
      maxDate={maxDate}
      value={valueDate &&  valueDate.isValid() ? valueDate : null}
      onChange={(date: dayjs.Dayjs | null) => {
        onChange(component, formatDateTime(date, component));
      }}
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
    />
  </>
  );
};
