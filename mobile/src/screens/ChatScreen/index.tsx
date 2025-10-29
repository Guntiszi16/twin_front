import React from 'react';
import ChatView from './ChatView';
import { KeyboardAvoidingView as KeyboardAvoidingViewRN, Platform, SafeAreaView} from 'react-native';
import {KeyboardProvider, KeyboardAvoidingView} from 'react-native-keyboard-controller';
import {ImageBackground} from '../../components';

export const ChatScreen = () => {
 

  const renderChatViewForAndroid =()=>{
    return <KeyboardProvider> 
              <KeyboardAvoidingView
                style={{flex: 1 }}
                behavior="padding"
                enabled={true}
              >
                <ChatView />
              </KeyboardAvoidingView>
            </KeyboardProvider>
  }

   const renderChatViewForIOS =()=>{
    return <KeyboardAvoidingViewRN
              behavior={'padding'}
              style={{flex: 1}}>
               <ChatView/>
            </KeyboardAvoidingViewRN>
  }
  return (
    <React.Fragment>
      <ImageBackground
        Children={
          <SafeAreaView
            style={{
              flex: 1,
            }}>
              {Platform.OS==='android' ? renderChatViewForAndroid() : renderChatViewForIOS()}
          </SafeAreaView>
        }
      />
    </React.Fragment>
  );
};