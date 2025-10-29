import React, {Component} from 'react';
import {
  DeviceEventEmitter,
  findNodeHandle,
  ScrollView,
  UIManager,
  View,
} from 'react-native';
import useStyles from './styleSheet';
import {Message} from './Message';
import {TwinAppEvent, IMessage} from '@twin-shared';
import {AppContext} from '../../providers';
import {DotLoading} from '../../components';
import {RootState} from '../../app/store';
import {connect} from 'react-redux';
import {ITwinTheme} from '@twin-shared';
import layout from '../../layout';

class MessageListComponent extends Component<
  {messageList: any[]; aiAgentIsTyping: boolean; theme: ITwinTheme},
  {timerRunning: boolean; styles: any}
> {
  //@ts-ignore
  context!: React.ContextType<typeof AppContext>;
  private _scrollViewRef: ScrollView | null | undefined;
  private _nodes: Map<number, any> | null;
  static contextType = AppContext;

  constructor(props: {
    messageList: Array<IMessage>;
    aiAgentIsTyping: boolean;
    theme: ITwinTheme;
  }) {
    super(props);
    this.state = {
      timerRunning: false,
      styles: useStyles(props.theme, layout),
    };
    this._nodes = new Map();
  }

  componentDidMount() {
    DeviceEventEmitter.addListener(TwinAppEvent.onScrollToEnd, _ =>
      this._scrollViewRef?.scrollToEnd({animated: true}),
    );

    DeviceEventEmitter.addListener(TwinAppEvent.onScrollToElement, _ => {
      const lastIndex = this.props.messageList.length - 1;
      this.scrollToElement(lastIndex);
    });
  }

  componentDidUpdate(prevProp: any): void {
    const {isChatBoxFocused, isKeyboardVisible} = this.context;
    if ((isChatBoxFocused && isKeyboardVisible) || isChatBoxFocused) {
      setTimeout(() => this._scrollViewRef?.scrollToEnd({animated: true}), 500);
    }

    if (prevProp.theme.name !== this.props.theme.name) {
      this.setState(prevState => ({
        ...prevState,
        styles: useStyles(this.props.theme, layout),
      }));
    }
  }

  componentWillUnmount(): void {
    this._nodes?.clear();
    DeviceEventEmitter.removeAllListeners(TwinAppEvent.onScrollToEnd);
    DeviceEventEmitter.removeAllListeners(TwinAppEvent.onScrollToElement);
  }

  scrollToElement = (indexOf: number) => {
    const node = this._nodes?.get(indexOf);
    const nodeHandle = findNodeHandle(node) || 0;
    UIManager.measureLayout(
      nodeHandle,
      this._scrollViewRef?.getInnerViewNode(),
      () => {},
      (_, y) => this._scrollViewRef?.scrollTo({y, animated: true}),
    );
  };

  renderaiAgentIsTyping() {
    const styles = this.state.styles;

    return (
      <View style={[styles.ml_aiAggentTypingContainer]}>
        <DotLoading />
      </View>
    );
  }

  render(): React.ReactNode {
    const {messageList, aiAgentIsTyping} = this.props;
    const styles = this.state.styles;

    return (
      <View style={styles.ml_wrapper}>
        <ScrollView
          ref={ref => {
            this._scrollViewRef = ref;
          }}
          keyboardShouldPersistTaps="handled"
          style={styles.ml_scroll}
          contentContainerStyle={styles.ml_container}>
          {messageList.map((message, index) => (
            <View ref={ref => this._nodes?.set(index, ref)}>
              <Message message={message as unknown as IMessage} key={index} />
            </View>
          ))}
          {aiAgentIsTyping && this.renderaiAgentIsTyping()}
        </ScrollView>
      </View>
    );
  }
}

const mapStateToProps = (state: RootState) => {
  return {
    messageList: state.message.list,
    aiAgentIsTyping: state.message.aiAgentIsTyping,
  };
};

export const MessageList = connect(mapStateToProps)(MessageListComponent);