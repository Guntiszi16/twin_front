import React, {useRef, useEffect, ReactElement} from 'react';
import {Animated, StyleProp, ViewStyle} from 'react-native';
import styles from './styleSheet';

type PulseCircleProps = {
  color: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactElement;
};

export const PulseCircle = ({color, style, children}: PulseCircleProps) => {
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [pulseAnim]);

  const pulseStyle: Animated.WithAnimatedValue<StyleProp<ViewStyle>> = {
    opacity: pulseAnim,
    transform: [
      {
        scale: pulseAnim.interpolate({
          inputRange: [0.5, 1],
          outputRange: [1, 1.1],
        }),
      },
    ],
  };

  return (
    <Animated.View testID={"pulse-circle"}
      style={[styles.circle, pulseStyle, style, {backgroundColor: color}]}>
      {children}
    </Animated.View>
  );
};
