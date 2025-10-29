import React, { useContext } from "react";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";
import { Switch } from "antd";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";
import styled from "styled-components";

interface SwitchInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  args?: any;
}

const StyledSwitch = styled(Switch)<{ $fontScale: number }>`
  height: ${props => props.$fontScale != 1 ? 30 * props.$fontScale * 0.5 : 20}px !important;
  min-width: ${props => 40 * props.$fontScale}px !important;
  .ant-switch-handle::before {
    bottom: ${props => props.$fontScale != 1 ? -1 * props.$fontScale : 0}px !important;
  }
  .ant-switch-inner-checked {
    font-size: ${props => 10 * props.$fontScale}px !important;
  }
  .ant-switch-inner-unchecked {
    font-size: ${props => 10 * props.$fontScale}px !important;
  }
`;

export const SwitchInput = (props: SwitchInputProps) => {
  const { data, component, onChange, args, ...restArgs } = props;
  const { theme, fontScale } = useContext(ThemeContext);
  const bgColor = theme.isDark ? "#444444" : theme.colors.primary;

  return (
    <StyledSwitch
      $fontScale={fontScale}
      checkedChildren={<CheckOutlined />}
      unCheckedChildren={<CloseOutlined />}
      checked={data[component.comp_id]}
      onChange={(value) => onChange(component, value)}
      {...args}
      {...restArgs}
      style={{
        backgroundColor: bgColor,
        fontSize: defaultFontSize * fontScale,
      }}
    />
  );
};
