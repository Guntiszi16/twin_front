import React from 'react';
import {Svg, Path, SvgProps, G, Line} from 'react-native-svg';
import {View} from "react-native";
export const LessSvg = (props: SvgProps) => {
  return (
      <Svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          // stroke={MyTheme.colors.primary}
          // strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...props}>

      <Path d="M15 18l-6-6 6-6" />
      </Svg>


  );
};
