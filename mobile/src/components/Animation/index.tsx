import React, { useEffect, useRef } from "react";
import { setAnimation, updateAnimationState } from "../../features/message/messageSlice";
import { useDispatch } from "react-redux";
import LottieView from "lottie-react-native";
import { Dimensions, Text, View, ViewStyle } from "react-native";

interface AnimationProps {
  component: any;
}

export const Animation = (props: AnimationProps) => {
  const { component } = props;
  const insideParent = component.is_inside_parent;
  const dispatch = useDispatch();
  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  const getMarginStyle = () => { 
    const fixedHeight = Dimensions.get('window').height * 0.4;
    const fixedWidth = Dimensions.get('window').width * 0.9;

    return {
      paddingTop: (component.top_margin ?? 0) * fixedHeight,
      paddingBottom: (component.bottom_margin ?? 0) * fixedHeight,
      paddingLeft: (component.left_margin ?? 0) * fixedWidth,
      paddingRight: (component.right_margin ?? 0) * fixedWidth,
      width: fixedWidth,
      height: fixedHeight,
      
    };
  };

  const getPositionStyle = () => {
    return {
      top: (component.top_margin ?? 0) * screenHeight,
      bottom: (component.bottom_margin ?? 0) * screenHeight,
      left: (component.left_margin ?? 0) * screenWidth,
      right: (component.right_margin ?? 0) * screenWidth,
    };
  };

  useEffect(() => {
    if (component?.hidden || !component?.duration_seconds || !dispatch) return;

    const duration = component.duration_seconds * 1000;
    const timer = setTimeout(() => {
      dispatch(updateAnimationState({ comp_id: component.comp_id }));
      dispatch(setAnimation(undefined));
    }, duration);
  
    return () => clearTimeout(timer);
  }, [component, dispatch]);

  if (component.hidden) {
    return null;
  }

  const fullScreenStyle: ViewStyle = {
    position: "absolute",
    ...getPositionStyle(),
  };

  const insideStyle = {
    flex:1,
    ...getMarginStyle(),
  };

  let aniamtionData;
  if (component?.animation_name === 'fireworks') {
    aniamtionData = require('@twin-shared/lib/assets/animations/fireworks.json')
  } else if (component?.animation_name === 'badge') {
    aniamtionData = require('@twin-shared/lib/assets/animations/badge.json')
  } else if (component?.animation_name === 'confetti') {
    aniamtionData = require('@twin-shared/lib/assets/animations/confetti.json')
  }

  if (!aniamtionData) {
    return null;
  } 

  return (
    <View style={insideParent ? insideStyle : fullScreenStyle}>
       <LottieView
                source={aniamtionData}
                style={{ width: "100%", height: "100%" }}
                autoPlay  
                loop={component?.loop ?? false} 
                onAnimationFinish={() => {
                  if (!component.duration_seconds && !component.loop) {
                    dispatch(updateAnimationState({ comp_id: component.comp_id }));
                    dispatch(setAnimation(undefined));
                  }
                }}
              />
    </View>
  );
};
