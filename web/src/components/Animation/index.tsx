import React, { useEffect } from "react";
import Lottie from "lottie-react";
import { setAnimation, updateAnimationState } from "../../features/message/messageSlice";
import { useDispatch } from "react-redux";

interface AnimationProps {
  component: any;
}

export const Animation = (props: AnimationProps) => {
  const { component } = props;
  const insideParent = component.is_inside_parent;
  const dispatch = useDispatch();

  const getMarginStyle = () => { 
    return {
      marginTop: `${(component.top_margin ?? 0) * 100}%`,
      marginBottom: `${(component.bottom_margin ?? 0) * 100}%`,
      marginLeft: `${(component.left_margin ?? 0) * 100}%`,
      marginRight: `${(component.right_margin ?? 0) * 100}%`,
    };
  };

  const getPositionStyle = () => {
    return {
      top: `${(component.top_margin ?? 0) * 100}%`,
      bottom: `${(component.bottom_margin ?? 0) * 100}%`,
      left: `${(component.left_margin ?? 0) * 100}%`,
      right: `${(component.right_margin ?? 0) * 100}%`,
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

  const fullScreenStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0)",
    zIndex: 9999,
    overflow: "hidden",
    ...getPositionStyle(),
  };

  const insideStyle: React.CSSProperties = {
    backgroundColor: "rgba(0, 0, 0, 0)",
    zIndex: 9999,
    overflow: "hidden",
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
    <div style={insideParent ? insideStyle : fullScreenStyle}>
      <Lottie
        style={{ width: "100%", height: "100%" }}
        animationData={aniamtionData}
        loop={component?.loop ?? false} 
        onComplete={() => {
          if (!component.duration_seconds && !component.loop) {
            dispatch(updateAnimationState({ comp_id: component.comp_id }));
            dispatch(setAnimation(undefined));
          }
        }}
      />
    </div>
  );
};
