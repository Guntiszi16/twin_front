import React, { useContext, useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import Dot from './Dot'; // Import the Dot component
import { ThemeContext } from '../../providers';
import useStyles from './styleSheet';

export const DotLoading = () => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const animation1 = useRef(new Animated.Value(0)).current;
  const animation2 = useRef(new Animated.Value(0)).current;
  const animation3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (animation, delay) => {
      return Animated.sequence([
        Animated.timing(animation, {
          toValue: 1,
          duration: 500,
          delay: delay,
          useNativeDriver: false,
        }),
        Animated.timing(animation, {
          toValue: 0,
          duration: 500,
          useNativeDriver: false,
        }),
      ]);
    };

    Animated.loop(
      Animated.stagger(250, [
        animate(animation1, 0),
        animate(animation2, 0),
        animate(animation3, 0),
      ])
    ).start();
  }, [animation1, animation2, animation3]);

  return (
    <View style={styles.container}>
      <Dot animation={animation1} />
      <Dot animation={animation2} />
      <Dot animation={animation3} />
    </View>
  );
};