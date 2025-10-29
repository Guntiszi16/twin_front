import React from "react";
import { Tooltip as AntdTooltip } from "antd";

interface TooltipProps {
  component: any;
  render: (child: any) => void;
}

export const Tooltip = (props: TooltipProps) => {
  const { component, render, ...rest } = props;
  const uiArgs = component?.ui_args?.web ?? {};
  return (
    <div
      style={{ width: "-webkit-fill-available" }}
      key={`div-${component.comp_id}`}
    >
      <AntdTooltip
        key={component?.comp_id}
        title={component?.title}
        trigger={component?.trigger}
        placement={component?.placement}
        {...uiArgs}
      >
        {component.children.map((child: any) => render(child))}
      </AntdTooltip>
    </div>
  );
};
