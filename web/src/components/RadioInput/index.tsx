import React, { useContext } from "react";
import { Radio } from "antd";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";
import styled from "styled-components";

interface RadioInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

const StyledRadio = styled(Radio)<{ $fontScale: number }>`
  .ant-radio-inner {
    width: ${props => 14 * props.$fontScale}px !important;
    height: ${props => 14 * props.$fontScale}px !important;
  }
  .ant-radio-inner::after {
    width: ${props => 14 * props.$fontScale}px !important;
    height: ${props => 14 * props.$fontScale}px !important;
    margin-block-start: ${props => -7 * props.$fontScale}px !important;
    margin-inline-start: ${props => -7 * props.$fontScale}px !important;
  }
  .ant-radio-wrapper {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
  .ant-radio + span {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
`;


export const RadioInput = (props: RadioInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange, args, ...rest } = props;
 
  return (
    <Radio.Group
      value={data[component.comp_id]}
      onChange={(e) => onChange(component, e.target.value)}
      {...args}
      {...rest}
      style={{
        color: theme.colors.textPrimary,
        borderColor: theme.isDark ? theme.colors.border : null,
      }}
    >
      {component.options.map((option: any) => (
        <StyledRadio
          $fontScale={fontScale}
          key={option.value}
          value={option.value}
          style={{
            color: theme.isDark ? theme.colors.textSecondary : "black",
            fontSize: defaultFontSize * fontScale,
          }}

        >
          {option.label}
        </StyledRadio>
      ))}
    </Radio.Group>
  );
};
