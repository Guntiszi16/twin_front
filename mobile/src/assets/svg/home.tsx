import React from 'react';
import { Svg, Path, SvgProps, G, Line } from 'react-native-svg';
export const HomeSvg = (props: SvgProps) => {
    return (
        <Svg viewBox="0 0 24 24" width='30px' height={'30px'} {...props} >
            <Path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></Path>
        </Svg>
    );
};



