import React, { useContext } from "react";
import { Select } from "antd";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";
import styled from "styled-components";

interface SelectInputProps {
  data: any;
  component: any;
  args: any;
  allowMultiSelect: boolean;
  onChange: (component: any, value: any) => void;
}

const StyledSelect = styled(Select)<{ $fontScale: number }>`
  .ant-select-selector {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
  .ant-select-item {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
`;

export const SelectInput = (props: SelectInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const {
    data,
    component,
    args,
    allowMultiSelect = false,
    onChange,
    ...rest
  } = props;

  

  return (
    <StyledSelect
      $fontScale={fontScale}
      placeholder={component.placeholder}
      value={data[component.comp_id]}
      mode={allowMultiSelect ? "multiple" : undefined}
      onChange={(value) => onChange(component, value)}
      {...args}
      {...rest}
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        borderRadius: 5,
      }}
      dropdownStyle={{ backgroundColor: theme.isDark ? "gray" : "white" }}
    >
      {component.options.map((option: any) => (
        <StyledSelect.Option
          key={option.value}
          value={option.value}
          style={{
            backgroundColor: theme.isDark ? "gray" : "white",
            fontSize: defaultFontSize * fontScale
          }}
        >
          {option.label}
        </StyledSelect.Option>
      ))}
    </StyledSelect>
  );
};
