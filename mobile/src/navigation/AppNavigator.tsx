import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ChatScreen, VideoScreen} from '../screens';
import { Linking } from './Linking';
import { VlcVideoScreen } from '../screens/VlcVideoScreen';
import { YoutubeVideoScreen } from '../screens/YoutubeVideoScreen';


export type RootStackParamList = {
  main: undefined;
  VideoScreen: {
    component: any;
  };
  VlcVideoScreen: {
    component: any;
  };
  YoutubeVideoScreen: {
    component: any;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer linking={Linking}>
      <Stack.Navigator 
       screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 200,
      }}
      >
        <Stack.Screen
          name="main"
          // options={{animation: 'ios', headerShown: false}}
          component={ChatScreen}
        />
        <Stack.Screen
          name="VideoScreen"
          component={VideoScreen}
          options={{
            headerShown: false,
            presentation: 'fullScreenModal',
          }}
        />
         <Stack.Screen
          name="VlcVideoScreen"
          component={VlcVideoScreen}
          options={{
            headerShown: false,
            presentation: 'fullScreenModal',
          }}
        />
           <Stack.Screen
          name="YoutubeVideoScreen"
          component={YoutubeVideoScreen}
          options={{
            headerShown: false,
            presentation: 'fullScreenModal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
