import React, {useContext, useMemo} from 'react';
import {View, ViewStyle} from 'react-native';
import {AppText} from '../../components/AppText';
import {ChatBubble} from './ChatBubble';
import {UiComponent} from './UiComponent';
import {IMessage, hexToRgba} from '@twin-shared';
import {ThemeContext} from '../../providers';
import useStyles from './styleSheet';
import layout from '../../layout';

interface ChatMessageProps {
  message: IMessage;
  style?: ViewStyle;
}

const InnerChatMessage = ({message}: ChatMessageProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme, layout, message.sender);
  const backgroundColor = useMemo(() => {
    if (message.sender === "user") {
      return hexToRgba(theme.colors.primary, theme.isDark ? 0.8 : 0.6)
    } else if (message.sender === "ai_agent") {
      return hexToRgba(theme.colors.background, 0.6)
    }
    return undefined;
  }, [message.sender, theme.colors.primary, theme.colors.background, theme.isDark]);

  if (message.type === 'text') {
    return (
      <View style={styles.icm_wrapper}>
        <View
          style={{...styles.icm_container, backgroundColor}}>
          <AppText style={{flex: 1}}>{message.payload}</AppText>
        </View>
      </View>
    );
  }
  return <UiComponent message={message} />;
};

export const Message = ({message}: ChatMessageProps) => {
  const {theme, fontScale} = useContext(ThemeContext);
  return useMemo(() => {
    if (!message.payload) return <></>;
    return (
      <ChatBubble fullWidth={message.type === 'ui_component'}>
        <InnerChatMessage message={message} />
      </ChatBubble>
    );
  }, [message, theme.name, fontScale]);
};
