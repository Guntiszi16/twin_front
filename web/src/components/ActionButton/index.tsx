import { Button } from "antd";
import { useSocketContext } from "../../providers";
import { ThemeContext } from "../../providers/ThemeProvider";
import { useContext } from "react";
import { defaultFontSize } from "../../utility";

const defaultstyleClass = "!rounded-[5px]";

export const ActionButton = ({
  messageid,
  component,
  data,
}: {
  messageid: string;
  component: any;
  data: any;
}) => {
  const { sendUiComponentAction } = useSocketContext();
  const { theme, fontScale } = useContext(ThemeContext);
  const backgroundColor = component?.backgroundColor || theme.colors.primary;
  const textColor = component?.textColor || theme.colors.textPrimary;

  return (
    <Button
      key={component.comp_id}
      onClick={() => {
        const action_payload = component?.action_payload || {};
        sendUiComponentAction(messageid, component.comp_id, component.action, data,action_payload)
      }
      }
      style={{
        backgroundColor: backgroundColor,
        color: textColor,
        border: 0,
        fontSize: defaultFontSize * fontScale,
        marginBottom:'8px' 
      }}
      className={`${defaultstyleClass} rounded-[5px] min-h-7 h-auto`}
    >
      {component.label}
    </Button>
  );
};
