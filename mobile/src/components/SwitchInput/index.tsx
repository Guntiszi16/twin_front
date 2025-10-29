import React, { useState, useEffect, useRef, useContext } from 'react';
import {
  View,
  Text,
  TouchableWithoutFeedback,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { IconOutline } from '@ant-design/icons-react-native';
import useStyles from './styleSheet';
import { ThemeContext } from '../../providers';

export function hexToRgb(hex: string) {
  var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, function (m, r, g, b) {
    return r + r + g + g + b + b;
  });

  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `rgb(${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)})`
    : null;
}

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

export const SwitchInput = (props: any) => {
  const { theme, allowFontScaling } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const { data, component, onChange, disabled } = props;
  const animationSpeed = null;
  const buttonBorderWidth = null;
  const switchBorderWidth = null;
  const buttonColor = '';
  const buttonPadding = 3;
  const switchLeftText = 'T';
  const switchRightText = 'X';
  const switchBorderColor = '#F3DFA2';
  const buttonBorderColor = '#997048';
  const switchBackgroundColor = '#9B9F9A';
  const onSwitchBackgroundColor = '#167A89';
  const buttonWidth = 26;
  const switchWidth = 70;
  const onSwitchButtonText = '';
  const buttonText = '';
  const startOnLeft = data[component.comp_id] ? true : false;
  const switchRightTextStyle = {
    color: 'white',
    fontSize: 14,
    paddingHorizontal: 5,
  };
  const switchLeftTextStyle = {
    color: 'white',
    fontSize: 14,
    paddingHorizontal: 5,
    tintColor: '#FFFFFF',
  };
  const onSwitchButtonTextStyle = {};
  const buttonTextStyle = {};
  const onSwitch = () => {
    setTimeout(() => {
      onChange(component, true);
    }, 500);
  };
  const onSwitchReverse = () => {
    setTimeout(() => {
      onChange(component, false);
    }, 500);
  };
  const [toggleRight, setToggleRight] = useState(
    startOnLeft === true ? true : false,
  );

  const colorAnim = useRef(new Animated.Value(0)).current;
  const colorAnimInterpolation =
    onSwitchBackgroundColor &&
    useRef(
      colorAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [
          switchBackgroundColor
            ? hexToRgb(switchBackgroundColor)
            : hexToRgb('#BBD8B3'),
          hexToRgb(onSwitchBackgroundColor),
        ],
      }),
    ).current;

  const layoutAnim = {
    Opacity: () =>
      LayoutAnimation.configureNext(
        LayoutAnimation.create(
          animationSpeed ? animationSpeed : defaultValues.animationSpeed,
          LayoutAnimation.Types.easeOut,
          LayoutAnimation.Properties.opacity,
        ),
      ),
  };

  const changeToggle = () => {
    setToggleRight(!toggleRight);
  };

  const changeColor = () => {
    if (toggleRight) {
      Animated.timing(colorAnim, {
        toValue: 1,
        duration: animationSpeed
          ? animationSpeed
          : defaultValues.animationSpeed,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(colorAnim, {
        toValue: 0,
        duration: animationSpeed
          ? animationSpeed
          : defaultValues.animationSpeed,
        useNativeDriver: false,
      }).start();
    }
  };

  useEffect(() => {
    if (toggleRight && onSwitch) {
      onSwitch();
    } else if (!toggleRight && onSwitchReverse) {
      onSwitchReverse();
    }
    if (onSwitchBackgroundColor) {
      changeColor();
    }
  }, [toggleRight]);

  const defaultValues = {
    button: {
      size: {
        width: 20,
        height: 20,
      },
      padding: 0,
      color: {
        backgroundColor: '#FFFFFF',
      },
    },
    switch: {
      size: {
        width: 50,
      },
      color: {
        backgroundColor: '#D4EDE1',
      },
    },
    animationSpeed: 200,
  };

  const buttonStyle = {
    height: buttonWidth
      ? buttonWidth
      : !buttonWidth && switchWidth
        ? switchWidth / 2
        : defaultValues.button.size.width,
    width: buttonWidth
      ? buttonWidth
      : !buttonWidth && switchWidth
        ? switchWidth / 2
        : defaultValues.button.size.width,
    backgroundColor: component?.backgroundColor || theme.colors.background,
    borderWidth: buttonBorderWidth ? buttonBorderWidth : 0,
    borderColor: buttonBorderColor ? buttonBorderColor : null,
    borderRadius: buttonWidth
      ? buttonWidth / 2
      : !buttonWidth && switchWidth
        ? switchWidth
        : defaultValues.button.size.width / 2,
  };

  const toggleStyle = {
    flexDirection: switchLeftText || switchRightText ? 'row' : null,
    justifyContent: switchLeftText
      ? 'space-between'
      : switchRightText && !switchLeftText
        ? toggleRight
          ? 'flex-end'
          : 'space-between'
        : '',
    alignItems:
      !switchLeftText && !switchRightText
        ? toggleRight
          ? 'flex-end'
          : 'flex-start'
        : 'center',
    width:
      buttonWidth && !switchWidth
        ? buttonWidth * 2
        : buttonWidth >= switchWidth * 0.75
          ? buttonWidth * 1.1
          : switchWidth
            ? switchWidth
            : defaultValues.switch.size.width,
    backgroundColor: onSwitchBackgroundColor
      ? colorAnimInterpolation
      : switchBackgroundColor && !onSwitchBackgroundColor
        ? switchBackgroundColor
        : defaultValues.switch.color.backgroundColor,
    borderWidth: switchBorderWidth ? switchBorderWidth : 0,
    borderColor: switchBorderColor ? switchBorderColor : null,
    padding: buttonPadding ? buttonPadding : defaultValues.button.padding,
    borderRadius:
      buttonWidth && buttonPadding
        ? (buttonWidth + buttonPadding / 2) * 2
        : buttonWidth && !buttonPadding
          ? (buttonWidth + defaultValues.button.padding / 2) * 2
          : !buttonWidth && buttonPadding
            ? (defaultValues.button.size.width + buttonPadding / 2) * 2
            : switchWidth && !buttonWidth
              ? switchWidth * 2
              : (defaultValues.button.size.width +
                defaultValues.button.padding / 2) *
              2,
  };

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        !disabled ? (changeToggle(), layoutAnim.Opacity()) : null;
      }}>
      <Animated.View style={toggleStyle}>
        {switchLeftText && toggleRight && (
          <View
            style={{
              width:
                toggleStyle.width - buttonStyle.width - toggleStyle.padding * 2,
            }}>
            <View style={[styles.switchText, switchLeftTextStyle]}>
              <IconOutline name="check" size={20} color={'white'} />
            </View>
          </View>
        )}
        <View style={[styles.button, buttonStyle]}>
          {buttonText && onSwitchButtonText ? (
            toggleRight ? (
              <Text allowFontScaling={allowFontScaling} style={onSwitchButtonTextStyle}>{onSwitchButtonText}</Text>
            ) : (
              <Text allowFontScaling={allowFontScaling} style={buttonTextStyle}>{buttonText}</Text>
            )
          ) : onSwitchButtonText && !buttonText && toggleRight ? (
            <Text allowFontScaling={allowFontScaling} style={onSwitchButtonTextStyle}>{onSwitchButtonText}</Text>
          ) : buttonText ? (
            <Text allowFontScaling={allowFontScaling} style={buttonTextStyle}>{buttonText}</Text>
          ) : null}
        </View>
        {switchRightText && !toggleRight && (
          <View
            style={{
              width:
                toggleStyle.width - buttonStyle.width - toggleStyle.padding * 2,
            }}>
            <View style={[styles.switchText, switchRightTextStyle]}>
              <IconOutline name="close" size={20} color={'white'} />
            </View>
          </View>
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};
