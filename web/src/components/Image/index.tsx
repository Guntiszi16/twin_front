import React from "react";

interface ImageProps {
  component: any;
}

export const Image = (props: ImageProps) => {
  const { component } = props;
  const uiArgs = component.ui_args?.web ?? {};

  return (
    <img
      key={component.comp_id}
      src={component.src}
      alt={component.alt}
      style={{ maxWidth: "100%", maxHeight: "100%" }}
      {...uiArgs}
    />
  );
};
