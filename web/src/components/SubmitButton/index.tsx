import { Button } from "antd";
import { ReactComponent as SendIcon } from "@twin-shared/lib/assets/send.svg";
import { ThemeContext } from "../../providers";
import { useContext } from "react";
import { defaultFontSize } from "../../utility";

export const SubmitButton = ({ component }: { component: any }) => {
    const {theme, fontScale} = useContext(ThemeContext);
    const backgroundColor = component?.backgroundColor || theme.colors.secondary;
    const textColor = component?.textColor || theme.colors.textSecondary;
    const uiArgs = component?.ui_args?.web ?? {};
    return (
        <Button
            key={component.comp_id}
            htmlType="submit"
            className="rounded-[5px] max-[28px] min-h-[27px] h-auto"
            style={{
                backgroundColor: backgroundColor,
                color: textColor,
                fontSize: defaultFontSize * fontScale 
            }}
            {...uiArgs}
        >
            {component.label ? component.label : <SendIcon className="send-icon" fill={textColor} width={'16px'} height={'16px'} />}
        </Button>
    );
}