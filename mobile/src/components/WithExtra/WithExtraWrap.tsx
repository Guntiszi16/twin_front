import React, {ReactNode, useContext} from 'react';
import {TouchableOpacity, View} from 'react-native';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface WithExtraProps {
  extra: any;
  children: ReactNode;
  onClick: () => void;
}

export const WithExtraWrap = (props: WithExtraProps) => {
  const {extra, children, onClick} = props;
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        {children}
        <View />
      </View>
      {extra && (
        <TouchableOpacity style={styles.mgRight} onPress={onClick}>
          {extra}
        </TouchableOpacity>
      )}
    </View>
  );
};
