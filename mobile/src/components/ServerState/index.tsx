import React, {useContext, useEffect, useState} from 'react';
import {
  Animated,
  DeviceEventEmitter,
  Easing,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers/ThemeProvider';
import {useSocketContext} from '../../providers';
import {TwinAppEvent} from '@twin-shared';
import ArrowRotateIcon from '@twin-shared/lib/assets/arrowRotate.svg';
import { defaultInputFieldFontSize } from '../../utility';

export const ServerState = () => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {isOnline, reconnect} = useSocketContext();
  const [reconnecting, setReconnecting] = useState(false);
  const [error, setError] = useState(false);
  const spinValue = new Animated.Value(0);
  const fontSize = StyleSheet.flatten(styles.status)?.fontSize || defaultInputFieldFontSize;

  const spin = () => {
    spinValue.setValue(0);
    Animated.timing(spinValue, {
      toValue: 1,
      duration: 1500,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => spin());
  };

  const rotate = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  useEffect(() => {
    DeviceEventEmitter.addListener(TwinAppEvent.onReconnecting, () => {
      setError(false);
      setReconnecting(true);
    });
    DeviceEventEmitter.addListener(TwinAppEvent.onConnecting, () => {
      setError(false);
      setReconnecting(true);
    });
    DeviceEventEmitter.addListener(TwinAppEvent.onConnectionError, () => {
      setError(true);
      setReconnecting(false);
    });
    return () => {
      DeviceEventEmitter.removeAllListeners(TwinAppEvent.onReconnecting);
      DeviceEventEmitter.removeAllListeners(TwinAppEvent.onConnecting);
      DeviceEventEmitter.removeAllListeners(TwinAppEvent.onConnectionError);
      setReconnecting(false);
    };
  }, []);

  useEffect(() => {
    if (!isOnline) {
      setTimeout(
        () => DeviceEventEmitter.emit(TwinAppEvent.onScrollToEnd),
        500,
      );
    }

    if (isOnline) {
      setReconnecting(false);
    }
  }, [isOnline]);

  useEffect(() => {
    if (reconnecting) spin();
  }, [reconnecting]);

  const renderMessage = () => {
    if (error) return 'Connection was lost...';

    if (reconnecting) return 'Connecting to server...';

    return 'Disconnect server...';
  };

  if (isOnline) return <></>;

  return (
    <View style={styles.container}>
      <View style={styles.subView}>
        <Text allowFontScaling={allowFontScaling} style={[styles.status, {fontSize: fontSize * fontScale}]}>{renderMessage()}</Text>
        <TouchableOpacity onPress={() => reconnect()}>
          <Animated.View
            style={{
              transform: [{rotate: rotate}],
            }}>
            <ArrowRotateIcon width={24} height={24} style={{...styles.icon}} />
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
