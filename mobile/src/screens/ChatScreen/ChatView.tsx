import React, {useContext, useEffect} from 'react';
import {Alert, Pressable, StatusBar, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {AppDispatch, RootState, useAppDispatch} from '../../app/store';
import {ServerState} from '../../components';
import useStyles from './styleSheet';
import {setFullScreenActive, setAIAgentTyping} from '../../features/message/messageSlice';
import {ThemeContext, useAppContext} from '../../providers';
import Orientation from 'react-native-orientation-locker';
import { CartList, ChatBox, MessageList } from '../../features';
import { NotificationList } from '../../features/notification';
import { Animation } from '../../components/Animation';
import {BlurView} from '@react-native-community/blur';

const ChatView: React.FC = () => {
  const dispatch: AppDispatch = useAppDispatch();
  const { stationaryIsOpen, setStationaryIsOpen } = useAppContext();
  const aiAgentIsTyping = useSelector(
    (state: RootState) => state.message.aiAgentIsTyping,
  );
  const animation = useSelector((state: RootState) => state.message.animation);

  const fullScreenActive = useSelector(
      (state: RootState) => state.message.fullScreenActive,
    );
 
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);

  useEffect(() => {
    dispatch(setFullScreenActive(false));
    dispatch(setAIAgentTyping(false));
    Orientation.lockToPortrait();
    setStationaryIsOpen(null);
  }, []);

  const renderAnimationView = () => {
    if(!animation){
      return null;
    }
    return ( <Animation component={animation} />) 
  }

  // Check if any stationary component is open (CartList or NotificationList)
  const isBlurred = !!stationaryIsOpen;
  return (
    <View style={styles.container}>
     <StatusBar  translucent  backgroundColor={fullScreenActive ? 'black' :'transparent'}  /> 
      <CartList />
      <NotificationList />
      {/* Wrap the components that should be blurred in a View with blur effect */}
      <View style={[styles.chatContainer, isBlurred && styles.blurred]}>
        <MessageList theme={theme}/>
        <ServerState />
        <ChatBox disabled={isBlurred} />
      </View>

       {isBlurred && (
         <BlurView
          style={StyleSheet.absoluteFill}
          blurType={theme.isDark ? 'dark' : 'light'} 
          blurAmount={3}  
          reducedTransparencyFallbackColor="white" 
        />  
       )}  
      {renderAnimationView()}
    </View>
  );
};

export default ChatView;
