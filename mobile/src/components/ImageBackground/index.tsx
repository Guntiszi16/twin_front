import React, {ReactNode, useContext, useEffect} from 'react';
import {ImageBackground as Image, View} from 'react-native';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface ImageBackgroundProps {
  Children?: ReactNode | undefined;
}
export const ImageBackground = (props: ImageBackgroundProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  return (
    <View style={styles.container}>
      <Image source={{uri: theme.backgroundImage.mobile}} style={styles.image}>
        {props.Children}
      </Image>
    </View>
  );
};
