import React from 'react';
import { Svg, Path, SvgProps, G, Line } from 'react-native-svg';
export const ArrowUpSvg = (props: SvgProps) => {
    return (
        <Svg viewBox="0 0 24 24" width='20px' height={'20px'} stroke={'#000'} fill={'#000'} {...props} >
            <Path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></Path>
        </Svg>
    );
};
