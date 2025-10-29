import React, { useContext } from "react";
import { Radio } from "antd";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";

interface RadioButtonInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

export const RadioButtonInput = (props: RadioButtonInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange, args, ...rest } = props;
  return (
    <Radio.Group
      value={data[component.comp_id]}
      onChange={(e) => onChange(component, e.target.value)}
      {...args}
      {...rest}
    >
      {component.options.map((option: any) => (
        <Radio.Button
          key={option.value}
          value={option.value}
          style={{
            color: theme.isDark ? theme.colors.textSecondary : "black",
            backgroundColor: theme.colors.background,
            fontSize: defaultFontSize * fontScale,
            height: 'auto'
          }}
        >
          {option.label}
        </Radio.Button>
      ))}
    </Radio.Group>
  );
};
