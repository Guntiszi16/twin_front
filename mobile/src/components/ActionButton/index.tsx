import {Button} from '@ant-design/react-native';
import {View} from 'react-native';
import React, {useContext} from 'react';
import {AppText} from '../AppText';
import {useSocketContext} from '../../providers';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers/ThemeProvider';
import { defaultInputFieldMinHeight } from '../../utility';

export const ActionButton = ({
  msgid,
  data,
  component,
  args,
}: {
  msgid: string;
  data: any;
  component: any;
  args: any;
}) => {
  const {theme, fontScale, allowFontScaling} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const backgroundColor = component?.backgroundColor || theme.colors.primary;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const {sendUiComponentAction} = useSocketContext();
  const uiArgs = component.ui_args?.mobile ?? {};

  return (
    <View style={styles.container}>
      <Button
        onPress={() =>{
          const action_payload = component?.action_payload || {};
          sendUiComponentAction(msgid, component.comp_id, component.action, data, action_payload)
        }}
        style={{backgroundColor: backgroundColor, ...uiArgs, minHeight: defaultInputFieldMinHeight * fontScale / 1.5}}
        {...args}>
        <AppText allowFontScaling={allowFontScaling} style={{...styles.font14, color: textColor}}>
          {component.label}
        </AppText>
      </Button>
    </View>
  );
};