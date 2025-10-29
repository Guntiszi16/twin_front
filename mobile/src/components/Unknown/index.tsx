import React, {useContext} from 'react';
import {View} from 'react-native';
import {AppText} from '..';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface UnknownProps {
  component: any;
}

export const Unknown = (props: UnknownProps) => {
  const {component} = props;
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  return (
    <View key={component.comp_id} style={styles.container}>
      <AppText>{JSON.stringify(component, null, 2)}</AppText>
    </View>
  );
};
