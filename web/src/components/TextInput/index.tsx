import { useContext } from "react";
import { Input } from "antd";
import { ThemeContext } from "../../providers";
import { defaultFontSize } from "../../utility";
const { TextArea } = Input;

interface TextInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
  onChangeText?: (component: any, value: any) => void;  
}

export const TextInput = (props: TextInputProps) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { data, component, onChange,onChangeText, args, ...rest } = props;
 
 
  const renderTextArea = () => {
    return (<TextArea
      placeholder={component.placeholder}
      value={data[component.comp_id]}
      onChange={(e) => onChangeText(component, e.target.value)}
      autoSize={{ minRows: 1, maxRows: 5 }}
      key={`TextInput-${component.comp_id}`}
      {...args}
      {...rest}
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        border: 0,
        padding:10,
        fontSize : defaultFontSize * fontScale
      }}
    />)
  }
  const renderTextInput = () => {
    return ( 
       <Input 
      placeholder={component.placeholder} 
      value={data[component.comp_id]} 
      onChange={(e) => onChangeText(component, e.target.value)}   
      {...args} 
      {...rest}
      key={`TextInput-${component.comp_id}`}
      style={{  
        backgroundColor:  theme.colors.background,
        color: theme.colors.textPrimary, 
        border: 0  
      }}/> )
  }

  return (component?.multiline ? renderTextArea() : renderTextInput())
};
