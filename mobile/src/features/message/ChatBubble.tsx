import {useContext} from 'react';
import {View, ViewStyle} from 'react-native';
import React from 'react';
import layout from '../../layout';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

export interface MessageProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  fullWidth?: boolean;
}

export const ChatBubble = ({children, fullWidth}: MessageProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme, layout);
  const flex = fullWidth ? {flex: 1} : {};
  return (
    <View style={{...styles.cb_wrapper}}>
      <View style={{...styles.cb_description, ...flex}}>
        <View style={styles.cb_content}>{children}</View>
      </View>
    </View>
  );
};
