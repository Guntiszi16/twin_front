import {TouchableOpacity, View} from 'react-native';
import React, {useContext} from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

export interface SwitcherProps {
  activeState: boolean;
  firstState: React.ReactNode;
  secondState: React.ReactNode;
  setActiveState: (state: boolean) => void;
}

export default function Switcher(props: SwitcherProps) {
  const {activeState, firstState, secondState, setActiveState} = props;
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);

  return (
    <TouchableOpacity
      onPress={() => setActiveState(!activeState)}
      style={styles.container}>
      <View
        style={{
          ...styles.runner,
          transform: activeState ? [{translateX: 30}] : [{translateX: 0}],
        }}></View>
      <View style={styles.firstState}>{firstState}</View>
      <View style={styles.secondState}>{secondState}</View>
    </TouchableOpacity>
  );
}
