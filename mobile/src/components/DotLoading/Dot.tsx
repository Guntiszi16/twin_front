import React, {useContext} from 'react';
import {Animated, StyleSheet} from 'react-native';
import {ThemeContext} from '../../providers';

const DOT_SIZE = 14;
const DOT_HALF_SIZE = 7;
const DOT_MID_SIZE = 10;

const Dot = ({animation}: any) => {
  const {theme} = useContext(ThemeContext);
  return (
    <Animated.View
      style={[
        styles.dot,
        {
          width: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [DOT_MID_SIZE, DOT_SIZE],
          }),
          height: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [DOT_MID_SIZE, DOT_SIZE],
          }),
          backgroundColor: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [theme.colors.textPrimary, theme.colors.textSecondary],
          }),
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  dot: {
    borderRadius: DOT_HALF_SIZE, // Half of the maximum size
    margin: DOT_HALF_SIZE,
  },
});

export default Dot;
