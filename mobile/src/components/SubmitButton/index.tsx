import {Button, View, Icon as AntIcons} from '@ant-design/react-native';
import SendMsg from '@twin-shared/lib/assets/sendmsg.svg';
import React, {useContext} from 'react';
import {AppText} from '../AppText';
import styles from './styleSheet';
import {ThemeContext} from '../../providers';
import { defaultFontSize } from '../../utility';

export const SubmitButton = ({
  messageid,
  component,
  data,
  args,
  onSubmit,
}: {
  messageid: string;
  component: any;
  data: any;
  args: any;
  onSubmit: () => void;
}) => {
  const {theme, fontScale} = useContext(ThemeContext);
  const backgroundColor = component?.backgroundColor || theme.colors.secondary;
  const textColor = component?.textColor || theme.colors.textSecondary;
  const uiArgs = component.ui_args?.mobile ?? {};

  return (
    <View style={styles.container}>
      <Button
        onPress={onSubmit}
        {...uiArgs}
        style={{
          backgroundColor: backgroundColor,
          color: textColor,
          minHeight: 20 * fontScale / 1.5
        }}
        {...args}>
        {component.label ? (
          <AppText style={{color: textColor}}>
            {component.label}
          </AppText>
        ) : (
          <SendMsg width={20} height={20} fill={textColor} />
        )}
      </Button>
    </View>
  );
};
