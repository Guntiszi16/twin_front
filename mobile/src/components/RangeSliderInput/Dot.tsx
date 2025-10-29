import React, { useContext } from 'react';
import { ThemeContext } from '../../providers';
import { View } from 'react-native';
import { AppText } from '../AppText';

export const Dot = (props: { num: any; styles: any }) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const { num, styles } = props;

  return (
    <View>
      <View style={{ ...styles.dot, width: fontScale > 1.2 ? 30 * fontScale / 1.2 : 30, height: fontScale > 1.2 ? 30 * fontScale / 1.2 : 30 }}>
        <AppText style={{ color: theme.colors.textPrimary, fontSize: 12 }}>
          {num}
        </AppText>
      </View>
    </View>
  );
};
