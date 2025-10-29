import {Input,InputItem} from '@ant-design/react-native';
import React, {useContext,useRef, useState} from 'react';
import {View, TextInput as RNTextInput, Alert} from 'react-native';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';
import { defaultPlaceholderTextColor } from '../../constants/colors';
import { defaultInputFieldFontSize, defaultInputFieldMinHeight } from '../../utility';


interface TextInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  onChangeText: (component: any, value: any) => void;
}

export const TextInput = (props: TextInputProps) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange,onChangeText, ...rest} = props;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const backgroundColor = component?.backgroundColor || theme.colors.background;
  const {type} = component.ui_args?.mobile || {};

  const inputArea = useRef<any>();
  const [hasFocus,setHasFocus] = useState(false);

  const handleFocus = () => {
    setTimeout(() => {
      inputArea.current.focus()
      setHasFocus(true);   
    }, 1000);
  };  

  const renderTextArea =()=>{
    return <View>
            <Input.TextArea
              ref={inputArea}
              value={data[component.comp_id]}
              onChange={(e: any) => onChangeText(component, e?.target?.value)}
              placeholder={component.placeholder}
              autoSize={{ minRows: 1, maxRows: 5 }}
              last
              {...rest}
              placeholderTextColor={defaultPlaceholderTextColor}
              // keyboardType="numeric"
              styles={{
                container: { padding: 8 },
                input: { color: textColor, minHeight: defaultInputFieldMinHeight * fontScale }
              }}
              type={type} 
              allowFontScaling={allowFontScaling}
            />
            {!hasFocus && <RNTextInput style={{
              backgroundColor: 'rgba(250,0,0,0)', position: 'absolute',
              // width: '100%', height: '100%',
              left: 0, right: 0, bottom: 0,
              top: 0,
              padding: 8
            }}
              placeholderTextColor='transparent'
              onFocus={handleFocus}
            />}
    </View>
  }
  const renderTextInput = () => {
    return <InputItem
      value={data[component.comp_id]}
      onChange={(value: any) => onChangeText(component, value)}
      onSubmitEditing={(event) => {
        onChange(component, event.nativeEvent.text) 
      }}
      placeholder={component.placeholder}
      last
      {...rest}
      placeholderTextColor={defaultPlaceholderTextColor}
      keyboardType="numeric"
      styles={{
        input: {minHeight: defaultInputFieldMinHeight * fontScale }
      }}
      style={{ color: textColor, fontSize:  defaultInputFieldFontSize * fontScale,}}
      type={type}
      allowFontScaling={allowFontScaling} 
    />
  }

  return (
    <View style={[styles.container, {backgroundColor}]}>
      {component.multiline ? renderTextArea() : renderTextInput()}
    </View>
  );
};
