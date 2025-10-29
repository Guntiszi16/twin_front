/**
 * @format
 */
import {AppRegistry, Platform, Linking} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import { getApp } from '@react-native-firebase/app';
import { getMessaging } from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {PUSH_NOTIFICATION_OFFLINE_STORAGE_KEY} from '@twin-shared/lib/constants';
import notifee, {EventType} from '@notifee/react-native';

const messaging = getMessaging(getApp());

notifee.onBackgroundEvent(async ({type, detail}) => {
  const {notification, pressAction} = detail;
  const action_ids = ['dismiss', 'snooze'];

  if (type === EventType.ACTION_PRESS) {
    if (action_ids.includes(pressAction.id)) {
      // TODO - Make API Call
    }

    if (pressAction.id === 'open_in_chat') {
      const url = `twin://main?id=${notification.data.id}`;
      Linking.openURL(url).catch(err =>
        console.error('Failed to open URL:', err),
      );
    }
    await notifee.cancelNotification(notification.id);
  }
});

messaging.setBackgroundMessageHandler(async remoteMessage => {
  console.log(remoteMessage.messageId);
  const meta_data = JSON.parse(remoteMessage.data.meta_data);

  // For iOS Notifications
  if (Platform.OS === 'ios') {
    try {
      await notifee.setNotificationCategories([
        {
          id: 'twin-categories',
          actions: meta_data.actions.map(item => ({
            title: item.label,
            id: item.action.type,
          })),
        },
      ]);

      await notifee.displayNotification({
        title: remoteMessage.data.title,
        body: remoteMessage.data.body,
        ios: {
          categoryId: 'twin-categories',
        },
        data: remoteMessage.data,
      });
    } catch (error) {
      console.error('Notification Error:', error);
    }
  }

  // For Android Notifications
  if (Platform.OS === 'android') {
    try {
      await notifee.displayNotification({
        title: remoteMessage.data?.title,
        body: remoteMessage.data?.body,
        android: {
          channelId: 'twin',
          timeoutAfter:
            remoteMessage.data.ttl === '-1'
              ? undefined
              : parseInt(remoteMessage.data.ttl) * 1000,
          actions: meta_data.actions.map(item => ({
            title: item.label,
            pressAction: {id: item.action.type},
          })),
        },
        data: remoteMessage.data,
      });
    } catch (error) {
      console.error('Notification Error:', error);
    }
  }

  const data =
    (await AsyncStorage.getItem(PUSH_NOTIFICATION_OFFLINE_STORAGE_KEY)) || '[]';
  try {
    const existingNotifications = JSON.parse(data);
    existingNotifications.push(remoteMessage);
    await AsyncStorage.setItem(
      PUSH_NOTIFICATION_OFFLINE_STORAGE_KEY,
      JSON.stringify(existingNotifications),
    );

    // Setting the badge count
    if (Platform.OS === 'ios') {
      notifee
        .setBadgeCount(existingNotifications.length)
        .then(() => console.log('Badge count set!'));
    }
  } catch (err) {
    console.error('error', err);
  }
});

AppRegistry.registerComponent(appName, () => App);
