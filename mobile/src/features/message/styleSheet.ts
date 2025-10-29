import {ITwinTheme, hexToRgba, MessageSender, ThemeName} from '@twin-shared';
import {Platform, StyleSheet} from 'react-native';
import {ILayout} from '../../layout';

export default function getStyles(
  theme: ITwinTheme,
  layout: ILayout,
  sender?: MessageSender,
): any {
  return StyleSheet.create({
    // For ChatBubble Component
    cb_wrapper: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 20,
      paddingLeft: 10,
      paddingTop: 10,
      paddingBottom: 10,
      paddingRight: 10,
      maxWidth: layout.width,
    },
    cb_description: {
      flex: 1,
      justifyContent: 'center',
      flexDirection: 'column',
    },
    cb_content: {
      flexGrow: 1,
      color: 'black',
    },
    // For MessageList Component
    ml_wrapper: {
      flex: Platform.OS === 'android' ? 0.96 : 1,
    },
    ml_scroll: {
      flex: 1,
    },
    ml_container: {
      paddingTop: 70,
      flexGrow: 1,
      justifyContent: 'flex-end',
    },
    // For InnerChatMessage Component
    icm_wrapper: {
      flex: 1,
      alignItems: sender === 'user' ? 'flex-end' : 'flex-start',
    },
    icm_container: {
      padding: 15,
      justifyContent: 'center',
      borderTopLeftRadius: sender === 'user' ? 20 : 0,
      borderTopRightRadius: sender === 'user' ? 0 : 20,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      width: sender === 'ai_agent' ? '100%' : '80%',
     },
    ml_aiAggentTypingContainer: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      marginBottom: 20,
      marginLeft: 10,
      borderTopRightRadius: 20,
      borderBottomRightRadius: 20,
      borderBottomLeftRadius: 20,
      marginHorizontal: 0,
      paddingEnd: 10,
      backgroundColor: hexToRgba(theme.colors.background, 0.6),
    },
    // For UiComponent
    uic_form_item: {
      paddingLeft: 0,
    },
    uic_form_line: {
      paddingRight: 0,
      paddingVertical: 0,
    },
    uic_render_wrapper: {
      alignItems: sender === 'user' ? 'flex-end' : 'flex-start',
    },
    uic_render_container: {
      padding: 7,
      borderTopLeftRadius: sender === 'ai_agent' ? 0 : 20,
      borderTopRightRadius: sender === 'ai_agent' ? 20 : 0,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      width: '100%',
      borderStartColor: 'green',
      backgroundColor:
        sender === 'ai_agent'
          ? hexToRgba(theme.colors.background, 0.6)
          : hexToRgba(theme.colors.primary, 0.6),
    },

    bg_transparent: {
      backgroundColor: 'transparent',
    },
    transparent: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      borderBlockColor: 'transparent',
    },
    body_bottom: {
      height: 0,
    },
    ml_8: {
      marginLeft: 8,
    },
    form_title: {
      marginBottom: 4,
      backgroundColor: 'transparent',
    }
  });
}
