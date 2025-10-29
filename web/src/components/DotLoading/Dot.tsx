import React, { useContext } from "react";
import { useSpring, animated } from "react-spring";
import { ThemeContext } from "../../providers";

const DOT_SIZE = 14;
const DOT_HALF_SIZE = 7;
const DOT_MID_SIZE = 10;

const Dot = ({ animation }) => {
  const { theme } = useContext(ThemeContext);
  const colors = {
    dotStartColor: theme.colors.textPrimary,
    dotEndColor: theme.colors.textSecondary,
  };
  // Using useSpring from react-spring to handle animations
  const springProps = useSpring({
    from: {
      width: DOT_MID_SIZE,
      height: DOT_MID_SIZE,
      backgroundColor: colors.dotStartColor,
    },
    to: {
      width: animation ? DOT_SIZE : DOT_MID_SIZE,
      height: animation ? DOT_SIZE : DOT_MID_SIZE,
      backgroundColor: animation ? colors.dotEndColor : colors.dotStartColor,
    },
    config: { duration: 500 },
  });

  return (
    <animated.div
      style={{
        ...springProps,
        borderRadius: DOT_HALF_SIZE, // Half of the maximum size
        margin: DOT_HALF_SIZE,
      }}
    />
  );
};

export default Dot;
