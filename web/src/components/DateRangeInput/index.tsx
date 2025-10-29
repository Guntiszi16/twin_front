import React, { useContext } from "react";
import { DatePicker } from "antd";
import {
  convertDateTime,
  defaultFontSize,
  formatDateTime,
  getMinMaxDateFromRules,
} from "../../utility";
import { ThemeContext } from "../../providers";
import styled from "styled-components";
import dayjs from "dayjs";

interface DateRangeInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

const { RangePicker } = DatePicker;

const StyledRangePicker = styled(RangePicker)<{ fontScale: number }>`
  .ant-picker-input > input {
    font-size: ${props => defaultFontSize * props.fontScale}px !important;
  }
  .ant-picker-separator {
    font-size: ${props => defaultFontSize * props.fontScale}px !important;
  }
  .ant-picker-suffix {
    font-size: ${props => defaultFontSize * props.fontScale}px !important;
  }
  .ant-picker-clear {
    font-size: ${props => defaultFontSize * props.fontScale}px !important;
  }
`;

export const DateRangeInput = (props: DateRangeInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange, args, ...rest } = props;
   

 let minDate, maxDate;
   if (component?.validation_rules) {
    ({ minDate, maxDate } = getMinMaxDateFromRules(component.validation_rules));
  } 
  
  return (<>
    <StyledRangePicker
      $fontScale={fontScale} 
      picker={component.granularity === "day" ? "date" : component.granularity}
      placeholder={component.placeholder}
      value={convertDateTime(data[component.comp_id], component)}
      onChange={(date) => onChange(component, formatDateTime(date, component))}
      {...args}
      {...rest}
      className="min-h-9 h-auto"
      minDate={minDate}
      maxDate={maxDate}
      popupClassName={theme.isDark ? "dark-theme dark-theme-for-edge" : ""}
      popupStyle={{fontSize: defaultFontSize * fontScale}}
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        border: 0,
      }}
    /> 
  </>
  );
};
