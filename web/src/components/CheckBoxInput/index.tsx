import React, { useContext } from "react";
import { Checkbox } from "antd";
import type { CheckboxProps } from "antd";
import { CheckboxChangeEvent } from "antd/es/checkbox";
import { ThemeContext } from "../../providers";
import styled from "styled-components";
import { defaultFontSize } from "../../utility";

interface CheckBoxInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

const StyledCheckbox = styled(Checkbox)<{ $fontScale: number }>`
  .ant-checkbox-inner {
    width: ${props => 14 * props.$fontScale}px !important;
    height: ${props => 14 * props.$fontScale}px !important;
  }
  .ant-checkbox-inner:after {
    width: ${props => 5 * props.$fontScale}px !important;
    height: ${props => 8 * props.$fontScale}px !important;
  }
  .ant-checkbox-wrapper {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
  .ant-checkbox + span {
    font-size: ${props => defaultFontSize * props.$fontScale}px !important;
  }
`;

export const CheckBoxInput = (props: CheckBoxInputProps) => {
  const { data, component, onChange, args, ...rest } = props;
  const { fontScale } = useContext(ThemeContext);
  const uiArgs = component?.ui_args?.web ?? {};
 
  return (
    <StyledCheckbox
      $fontScale={fontScale}
      defaultChecked={component.default_value}
      checked={data[component.comp_id] ?? component.default_value}
      onChange={(e: CheckboxChangeEvent) => {
        onChange(component, e?.target?.checked);
      }}
      {...args}
      {...rest}
      {...uiArgs}
    >
      {component.label_position === "right" && component.label}
    </StyledCheckbox>
  );
};
