import { IconOutline } from '@ant-design/icons-react-native';
import {
  type IWaveformRef,
  UpdateFrequency,
} from '@simform_solutions/react-native-audio-waveform';
import { ComponentTypes, containsActionOrSubmitComponent, debounce, hexToRgba, TwinAppEvent } from '@twin-shared';
import SendMsg from '@twin-shared/lib/assets/sendmsg.svg';
import LottieView from 'lottie-react-native';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Animated,
  DeviceEventEmitter,
  Easing,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TextInputSubmitEditingEventData,
  View
} from 'react-native';
import Collapsible from 'react-native-collapsible';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector } from 'react-redux';
import { AppDispatch, RootState, useAppDispatch } from '../../app/store';
import { MicSvg } from '../../assets/svg/mic';
import { PulseCircle } from '../../components';
import { useRecording } from '../../hooks';
import { ThemeContext, useAppContext, useSocketContext } from '../../providers';
import { stopAudio } from '../../services/audio/playAudio';
import  {audioStreamPlayer} from '../../services/audio/AudioStreamPlayer';
import { defaultFontSize } from '../../utility';
import { setActiveVideoId, setIsRecordingActive, setAIAgentTyping } from '../message/messageSlice';
import { setTextChat } from './chatSlice';
import useStyles from './styleSheet';
 
export const ChatBox = ({ disabled = false }: { disabled?: boolean }) => {
  const [isVisibleTooltip, setIsVisibleTooltiop] = useState<boolean>(true);
  const [scaleAnimationOfMic] = useState(new Animated.Value(1));
  const [animationInputWidth] = useState(new Animated.Value(0));
  const [textInputWidth] = useState(new Animated.Value(1));
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-20)).current;
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const [inputHeight, setInputHeight] = useState<number>(40);
  const [timerRunning, setTimerRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const waveformRef = useRef<IWaveformRef>(null);
  const [isCollapsed, setIsCollapsed] = useState<boolean | undefined>(undefined);

  const {
    isKeyboardVisible,
    hasPermissions,
    requestPermissions,
    setIsChatBoxFocused,
  } = useAppContext();
  const {sendMessage, onMsgReceived} = useSocketContext();
  const dispatch: AppDispatch = useAppDispatch();
  const textChat = useSelector((state: RootState) => state.chat.textChat);
  const isRecordingActive = useSelector((state: RootState) => state.message.isRecordingActive);
  const [isTextChatFocused, setIsTextChatFocused] = useState(false);
  const [messageLabel, setMessageLabel] = useState<string | null>(null);
  const [voiceDuration, setVoiceDuration] = useState<number>(1);
  const {audioStart, audioStop} = useRecording('voice_transcript');
  const [recordingStarted, setRecordingStarted] = useState(false);
  const {isOnline} = useSocketContext();
  const fontSizeTimerText = StyleSheet.flatten(styles.timer_text)?.fontSize
  const messageList = useSelector((state: RootState) => state.message.list);

  const textInputRef = useRef<TextInput>(null);
  

  useEffect(() => {
    const handleNewMessage = () => {
        textInputRef.current?.focus(); // Set focus on the TextInput when new msg received.
     };
  
    // Register the listener
    onMsgReceived(handleNewMessage);
  
    return () => {
      // Cleanup the listener on unmount
      onMsgReceived(() => {});
    };
  }, [onMsgReceived]);


  useEffect(() => {
    setTimeout(() => {
      setIsVisibleTooltiop(false);
    }, 10000);
    dispatch(setIsRecordingActive(false)); 
  }, []);

  useEffect(() => {
    if (isRecordingActive || (textChat?.length > 0)){
      stopAudio();
      audioStreamPlayer.stopAudio();
    }
  }, [textChat, isRecordingActive]);

  useEffect(() => {
    // Animation for overlay effect
    Animated.timing(overlayOpacity, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    // Animation for up-down movement
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -20,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ]),
      {iterations: -1},
    ).start();
  }, []);

  useEffect(() => setIsChatBoxFocused(isTextChatFocused), [isTextChatFocused]);

  useEffect(() => {
    if (timerRunning) {
      const interval = setInterval(() => {
        setSeconds(seconds + 1);
      }, 1000);
      return () => {
        clearInterval(interval);
      };
    }
  }, [timerRunning, seconds]);

  const actionTypes = new Set([ComponentTypes.ActionButton, ComponentTypes.SubmitButton]);

  useEffect(() => { 
    let timeoutId:  NodeJS.Timeout | undefined;
    if (messageList && messageList.length > 0) {
    const lastAIAgentMessage = [...messageList].reverse().find(msg => msg.sender === "ai_agent");  
    const haveActionView = containsActionOrSubmitComponent(lastAIAgentMessage?.payload);
    if (haveActionView &&
      !isRecordingActive &&
      (textChat?.trim().length === 0)) {
        setIsCollapsed(true);
    } else {
        timeoutId = setTimeout(() => {
          setIsCollapsed(false);
          textInputRef.current?.focus();
        }, 100);
    }
    
    return () => {
      if (timeoutId) {clearTimeout(timeoutId);}
    }
  }
  }, [messageList]);


  const formatTime = (seconds: any) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min < 10 ? '0' : ''}${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleMicPressIn = () => {
    dispatch(setAIAgentTyping(false));
    waveformRef.current
      ?.startRecord({
        updateFrequency: UpdateFrequency.high,
      })
      .then(() => {})
      .catch(() => {});
    Animated.parallel([
      Animated.spring(scaleAnimationOfMic, {
        toValue: 2,
        friction: 3,
        useNativeDriver: true,
      }),

      Animated.timing(textInputWidth, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(animationInputWidth, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handleMicPressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnimationOfMic, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(textInputWidth, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(animationInputWidth, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const stopTimer = () => {
    setSeconds(0);
    setTimerRunning(false);
  };

  const handleContentSizeChange = () => {};

  const handleTextChange = (text: string) => {
    dispatch(setTextChat(text));
    const triggerChars = [" ", ".", ",", "!", "?","\n"]; 
    if (text.length > 0 && triggerChars.includes(text.slice(-1))) {
      sendMessage(text);
    }
    dispatch(setAIAgentTyping(false));
  };

  const handleEnter = (
    e: NativeSyntheticEvent<TextInputSubmitEditingEventData>,
  ) => {
    if (e.nativeEvent.text === 'Enter') {
      e.preventDefault();
    }
    if (textChat.trim() !== '') {
      dispatch(setActiveVideoId(undefined));
      sendMessage({type: 'text', label: messageLabel, payload: textChat.trim()+'\n'});
      dispatch(setAIAgentTyping(true));
     }
  };

  const pressSend = () => { 
    
    if (textChat.trim() !== '') {
      dispatch(setActiveVideoId(undefined));
      sendMessage({type: 'text', label: messageLabel, payload: textChat.trim()+'\n'});
      dispatch(setAIAgentTyping(true));
     }
  };

  const onPressOutHandler = debounce(() => {
    if (!hasPermissions) return;

    stopTimer();
    handleMicPressOut();
    audioStop()
      .then(() => {})
      .catch(() => {});
    setRecordingStarted(false);
    dispatch(setIsRecordingActive(false));
    isOnline && dispatch(setAIAgentTyping(true));
    setTimeout(() => DeviceEventEmitter.emit(TwinAppEvent.onScrollToEnd), 500);
  }, 1000);

  const onPressInHandler = () => {
    dispatch(setActiveVideoId(undefined));
    if (recordingStarted) {
      return;
    }

    if (!hasPermissions) {
      requestPermissions();
    } else {
      setRecordingStarted(true);
      dispatch(setIsRecordingActive(true));
      setTimerRunning(true);
      audioStart(voiceDuration)
        .then(() => {})
        .catch(() => {});
      handleMicPressIn();
    }
  };
  return (
    <View>
        {isCollapsed && <Pressable style={styles.roundToggleBtn} onPress={()=>{
                setIsCollapsed(!isCollapsed);
         }}>
          {isCollapsed ? (
            <IconOutline name="up" size={22} color="black"  />
          ) : (
            <IconOutline name="down" size={22} color="black"   />
          )}
        </Pressable>}
    <Collapsible collapsed={isCollapsed} style={{zIndex: 9999}} enablePointerEvents={true} >
    <View style={{ pointerEvents: 'auto' }}> 
    <View 
      style={[
        styles.cb_wrapper,
        {
          marginBottom:
            Platform.OS === 'android' ? (isKeyboardVisible ? 20 : 5) : 5,
        },
      ]}>
      <View style={styles.flex}>
        <Animated.View
          style={[
            styles.timer,
            {
              height: fontScale > 1.3 ? 'auto':  Math.max(40, inputHeight),
              transform: [{scaleX: animationInputWidth}],
            },
          ]}>
          <Text allowFontScaling={allowFontScaling} style={{...styles.timer_text, fontSize: fontSizeTimerText * fontScale}}>
            {timerRunning ? formatTime(seconds) : '00:00'}
          </Text>
          <LottieView
            source={require('../../assets/animations/wave.json')}
            style={{...styles.lottie_view, height: 100 * fontScale, width: 100 * fontScale}}
            autoPlay
            loop
          />
        </Animated.View>
        <Animated.View
          style={[
            {
              transform: [{scaleX: textInputWidth}],
            },
            styles.animated_view_1,
          ]}>
          <TextInput
            style={[
              {
                height: fontScale > 1 ? 'auto':  inputHeight,
                paddingHorizontal: timerRunning ? 0 : 10,
                overflow: 'hidden'
              },
              styles.text_input,
              {fontSize: defaultFontSize * fontScale},
              disabled && { opacity: 0.5 }  // Merged the disabled style here
            ]}
            ref={textInputRef}
            multiline
            placeholderTextColor="gray"
            placeholder={'Type or speak (press & hold mic button)'}
            onContentSizeChange={handleContentSizeChange}
            autoCapitalize="none"
            onFocus={() => setIsTextChatFocused(true)}
            onBlur={() => setIsTextChatFocused(false)}
            onChangeText={handleTextChange}
            value={textChat}
            onSubmitEditing={handleEnter}
            blurOnSubmit={true}
            allowFontScaling={allowFontScaling}
            editable={!disabled}
          />
        </Animated.View>
      </View>
      {textChat?.length > 0 ?
        (
          <Pressable
            style={[styles.pressableMic, disabled && { opacity: 0.5 }]}
            onPress={disabled ? undefined : pressSend}
            disabled={disabled}
            >
            <> 
              <SendMsg width={20} height={20} fill={theme.colors.primary} />
              {true && (
                <PulseCircle
                  color={hexToRgba('#A1865E', 0.5)}
                  style={styles.pulse_circle}
                />
              )}
            </>
          </Pressable>
        ) : 
      <Animated.View
        style={[
          {transform: [{scale: scaleAnimationOfMic}]},
          styles.switchersChild,
          {zIndex: timerRunning ? 99 : 0}
        ]}>
        <Pressable
          style={[styles.pressable, disabled && { opacity: 0.5 }]}
          onPressOut={disabled ? undefined : onPressOutHandler}
          onPressIn={disabled ? undefined : onPressInHandler}
          disabled={disabled}>
          <>
        
          <MicSvg stroke={'#A1865E'} strokeWidth={2} fill={'#A1865E'} />
            {true && (
              <PulseCircle
                color={hexToRgba('#A1865E', 0.5)}
                style={styles.pulse_circle}
              />
            )}
          </>
        </Pressable>
      </Animated.View>}

      {isVisibleTooltip && (
        <Animated.View
          style={[
            {
              top: timerRunning ? -80 : -65,
              transform: [{translateY}],
              opacity: overlayOpacity,
            },
            styles.animated_view_2,
          ]}>
          <View style={styles.animated_container}>
            <Text allowFontScaling={allowFontScaling} style={[styles.animated_text, {fontSize: defaultFontSize * fontScale}]}>Press & Hold</Text>
            <View style={styles.animated_view}>
              {Platform.OS === 'ios' ? (
                <IconOutline name="arrow-down" />
              ) : (
                <Icon name="arrow-down" color={'black'} />
              )}
            </View>
          </View>
        </Animated.View>
      )}
    </View>
    </View>
    </Collapsible>
    <SafeAreaView/>
    </View>
  );
};
