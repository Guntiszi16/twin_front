import { View } from '@ant-design/react-native';
import React, { useContext, useEffect } from 'react';
import { useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity } from 'react-native';
import useStyles from './styleSheet';
import { ThemeContext } from '../../providers';
import { defaultPlaceholderTextColor } from '../../constants/colors';
import { defaultInputFieldFontSize } from '../../utility';
import layout from '../../layout'
export const YourStepper = ({
  component,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  defaultValue = undefined,
  onChange,
  args
}: {
  data: any;
  component: any;
  args: any;
  min: number;
  max: number;
  step: number;
  defaultValue: any;
  onChange: any;
}) => {
  const { theme, allowFontScaling, fontScale } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const textColor = component?.textColor || theme.colors.textPrimary;
  const backgroundColor = component?.backgroundColor || theme.colors.background;
  const precision = args?.precision ?? 0;
  const formatValue = (val: number) => parseFloat(val.toString()).toFixed(precision);

  const [value, setValue] = useState(
    defaultValue !== undefined && defaultValue !== null && !isNaN(parseFloat(defaultValue))
      ? parseFloat(defaultValue).toFixed(precision)
      : '' // Set to blank if defaultValue is undefined or invalid
  );
  const [userTyping, setUserTyping] = useState(false);
  const textInputRef = useRef(null);


  useEffect(() => {
    let mValue=  defaultValue !== undefined && defaultValue !== null && !isNaN(parseFloat(defaultValue))
      ? parseFloat(defaultValue).toFixed(precision)
      : '' 
      setValue(mValue);

 }, [defaultValue]);


  const handleTextInputChange = (text: string) => {
    if (userTyping) {
      if (text === '') {
        // Allow blank input
        setValue('');
        return;
      }
      // Allow just the minus sign
      if (text === '-') {
        setValue(text);
        return;
      }
      // Handle input starting with a dot (e.g., ".6")
      if (text.startsWith('.') && !isNaN(parseFloat(`0${text}`))) {
        setValue(text);
        return;
      }
      // Handle negative numbers with decimal point (e.g., "-.3" or "-5.3")
      if (text.startsWith('-')) {
        if (text === '-.' || (text.startsWith('-.') && !isNaN(parseFloat(`-0${text.slice(1)}`)))) {
          setValue(text);
          return;
        }
        if (!isNaN(parseFloat(text))) {
          setValue(text);
          return;
        }
      }

      let value2 = parseFloat(text);
      if (isNaN(value2)) {
        setValue(''); // Keep blank if invalid input
         return;
      }
  
      // Allow the user to type freely without formatting
      setValue(text);
   }
};

  const handleFocus = () => {
    setUserTyping(true);
  };

  const handleBlur = () => {
    setUserTyping(false);
  
    if (value === '') {
      // If the input is blank, do nothing
      onChange(null);
      return;
    }
  
    let finalValue = parseFloat(value);
    if (isNaN(finalValue)) {
      finalValue = 0;
      if (finalValue < min || finalValue > max) {
        finalValue = min; // Default to min if 0 is out of range
      }
    } else if (finalValue < min) {
      finalValue = min;
    } else if (finalValue > max) {
      finalValue = max;
    }

    // Round the value according to precision
    finalValue = parseFloat(finalValue.toFixed(precision));
    // Convert negative zero to positive zero after rounding
    if (finalValue === 0) {
      finalValue = 0;
    }
  
    // Apply formatting on blur
    setValue(formatValue(finalValue));
    onChange(finalValue);
  };

  const increaseValue = () => {
    if (textInputRef.current) {
      textInputRef.current.blur();
    }
  
    let newValue;
    if (value === '') {
      // If zero is within range, use zero+step, otherwise use min+step
      newValue = (min <= 0 && max >= 0) ? parseFloat(step) : min + parseFloat(step);
    } else {
      newValue = parseFloat(value) + parseFloat(step);
    }
  
    if (newValue > max) {
      newValue = max;
    }
    setValue(formatValue(newValue));
    onChange(newValue);
  };

  const decreaseValue = () => {
    if (textInputRef.current) {
      textInputRef.current.blur();
    }
  
    let newValue;
    if (value === '') {
      // If zero is within range, use zero, otherwise use min
      newValue = (min <= 0 && max >= 0) ? 0 : min;
    } else {
      newValue = parseFloat(value) - parseFloat(step.toString());
    }
    
    if (newValue < min) {
      newValue = min;
    }
    setValue(formatValue(newValue));
    onChange(newValue);
  };

  const isDecreaseDisabled = parseFloat(value) <= min;
  const isIncreaseDisabled = parseFloat(value) >= max;

  return (
    <View>
      <View style={styles.container}>
        <View style={styles.btnContainer}>
          {!isDecreaseDisabled && (
            <TouchableOpacity
              activeOpacity={isDecreaseDisabled ? 1 : 0.5}
              style={[styles.button]}
              onPress={decreaseValue}>
              <Text
                style={[
                  styles.buttonText,
                  {
                    color: isDecreaseDisabled
                      ? theme.colors.disabledText
                      : theme.colors.textPrimary,
                    fontSize: defaultInputFieldFontSize * fontScale 
                  },
                ]}
                allowFontScaling={allowFontScaling}>
                -
              </Text>
            </TouchableOpacity>
          )}
        </View>
        <TextInput
          ref={textInputRef}
          style={[
            styles.input,
            { 
              backgroundColor: backgroundColor, 
              color: textColor, 
              fontSize: defaultInputFieldFontSize * fontScale,
              maxWidth: layout.width * 0.65 // 65% of screen width
            },
          ]}
          value={String(value === undefined ? '' : value)}
          placeholder={component.placeholder}
          placeholderTextColor={defaultPlaceholderTextColor}
          keyboardType= {min < 0 ? 'default' : 'numeric'}
          maxLength={max.toString().length}
          onChangeText={handleTextInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          allowFontScaling={allowFontScaling}
        />
        <View></View>
        <View style={styles.btnContainer}>
          {!isIncreaseDisabled && (
            <TouchableOpacity
              activeOpacity={isIncreaseDisabled ? 1 : 0.5}
              // style={styles.button}
              style={[styles.button]}
              onPress={increaseValue}>
              <Text allowFontScaling={allowFontScaling} style={[styles.buttonText, {
                color: isIncreaseDisabled
                  ? theme.colors.disabledText
                  : theme.colors.textPrimary, 
                fontSize: defaultInputFieldFontSize * fontScale
              }]}>+</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};
