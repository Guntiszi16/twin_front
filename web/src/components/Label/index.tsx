import { useContext } from "react";
import { ThemeContext } from "../../providers";

const FontStyle = {
  BOLD: "bold",
  ITALIC: "italic",
  NORMAL: "normal",
};

export const Label = ({ component }: { component: any }) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const fontSize = component?.fontSize;
  let fontStyle = component?.fontStyle;
  if (Array.isArray(fontStyle)) fontStyle = fontStyle[0];
  const uiArgs = component.ui_args ?? {}

  let styleClass = "";
  switch (fontStyle) {
    case FontStyle.BOLD:
      styleClass = "font-bold";
      break;
    case FontStyle.ITALIC:
      styleClass = "italic";
      break;
    case FontStyle.NORMAL:
      styleClass = "not-italic";
      break;
    default:
      break;
  }

  if (component.text)
    return (
      <span
        className={component.wrap ? `${styleClass} ` :`${styleClass} block` }         
        style={{
          ...uiArgs,
          fontSize: `${fontSize * fontScale}px`,
          color: theme.colors.textPrimary,
        }}
      >
        {component.text}
      </span>
    );
  return <></>;
};
