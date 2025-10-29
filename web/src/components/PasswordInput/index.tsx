import React, { useContext } from "react";
import { Input } from "antd";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";

interface PasswordInputProp {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

export const PasswordInput = (props: PasswordInputProp) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange, args, ...rest } = props;

  return (
    <Input.Password
      placeholder={component.placeholder}
      value={data[component.comp_id]}
      onChange={(e) => onChange(component, e.target.value)}
      {...args}
      {...rest}
      className="h-9"
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        border: 0,
        fontSize: defaultFontSize * fontScale
      }}
    />
  );
};
