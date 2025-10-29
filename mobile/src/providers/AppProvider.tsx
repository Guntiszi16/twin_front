import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Provider as AntProvider } from '@ant-design/react-native';
import enUS from '@ant-design/react-native/lib/locale-provider/en_US';
import { Alert, Keyboard, Platform, PermissionsAndroid, AppState, Linking } from 'react-native';
import {
  openSettings,
  PERMISSIONS,
  requestMultiple,
} from 'react-native-permissions';
import 'react-native-url-polyfill/auto';
import { useSelector } from 'react-redux';
import { AppDispatch, RootState, useAppDispatch } from '../app/store';
import { StationaryType } from '@twin-shared';
import { getApp } from '@react-native-firebase/app';
import {
  getMessaging,
  requestPermission,
  getToken,
  AuthorizationStatus as FirebaseAuthStatus,
} from '@react-native-firebase/messaging';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSocketContext } from './SocketProvider';
import {
  PUSH_NOTIFICATION_TOKEN_KEY,
  PUSH_NOTIFICATION_DEVICE_ID,
  PUSH_NOTIFICATION_TOKEN_ID,
  PUSH_NOTIFICATION_OFFLINE_STORAGE_KEY,
} from '@twin-shared/lib/constants';
import { addClickId, addNotification, removeNotification, updateClickIds } from '../features/notification/notificationSlice';
import notifee, { AndroidImportance, AuthorizationStatus } from '@notifee/react-native';

const messaging = getMessaging(getApp());

interface AppContextProps {
  readonly isKeyboardVisible: boolean;
  readonly isChatBoxFocused: boolean;
  dismissKeyboard: () => void;
  authToken: string | null;
  hasPermissions: boolean;
  hasNotificationPermissions: boolean;
  requestPermissions: () => void;
  requestNotificationPermission: () => void;
  setIsChatBoxFocused: (val: boolean) => void;
  stationaryIsOpen: StationaryType | null | boolean;
  setStationaryIsOpen: (val: StationaryType | null ) => void;
}

export const AppContext = createContext<AppContextProps>({
  isKeyboardVisible: false,
  isChatBoxFocused: false,
  dismissKeyboard: () => null,
  authToken: null,
  hasPermissions: false,
  hasNotificationPermissions: false,
  requestPermissions: () => null,
  requestNotificationPermission: () => null,
  setIsChatBoxFocused: () => null,
  stationaryIsOpen: null,
  setStationaryIsOpen: () => null,
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const { setNotification, isOnline } = useSocketContext();
  const authToken = useSelector((state: RootState) => state.app.authToken);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [isChatBoxFocused, setIsChatBoxFocused] = useState(false);
  const [hasPermissions, setHasPermissions] = useState(false);
  const [hasNotificationPermissions, setHasNotificationPermissions] =
    useState(false);
  const [notificationPermissionRequested, setNotificationPermissionRequested] =
    useState(false);
  const notificationList = useSelector((state: RootState) => state.notification.list);
  const notificationClickIds = useSelector((state: RootState) => state.notification.clickIds);
  const [stationaryIsOpen, setStationaryIsOpen] =
    useState<StationaryType | null >(null);
  const dispatch: AppDispatch = useAppDispatch();
  const appState = useRef(AppState.currentState);
  AsyncStorage.getItem(PUSH_NOTIFICATION_TOKEN_KEY).then(token =>
    setHasNotificationPermissions(!!token),
  );

  useEffect(() => {
    const tokenRefreshSubscription = messaging.onTokenRefresh(
      async newFcmToken => {
        const deviceId = await DeviceInfo.getUniqueId();
        const fcmToken = await AsyncStorage.getItem(
          PUSH_NOTIFICATION_TOKEN_KEY,
        );
        if (fcmToken && newFcmToken !== fcmToken) {
          await AsyncStorage.setItem(PUSH_NOTIFICATION_TOKEN_KEY, newFcmToken);
          await AsyncStorage.setItem(PUSH_NOTIFICATION_TOKEN_ID, '');
          await AsyncStorage.setItem(PUSH_NOTIFICATION_DEVICE_ID, deviceId);
        }
      },
    );

    const processInitialURL = async () => {
      const initialURL = await Linking.getInitialURL();
      if (initialURL) handleDeepLink(initialURL);
    };

    processInitialURL();

    const listener = Linking.addEventListener('url', (event) => handleDeepLink(event.url));

    return () => {
      listener.remove();
      tokenRefreshSubscription
    };
  }, []);


  useEffect(() => {
    let timeout: NodeJS.Timeout | null = null; // Initialize with `null`
    const handleVisibilityChange = () => {
      if (timeout) clearTimeout(timeout); // Check if `timeout` is valid
      timeout = setTimeout(() => {
        _getNotifications()
          .then(
            notifications => {
              const ids: any[] = [];
              notifications.forEach((payload: any) => {
                ids.push(payload.messageId)
                const notFound = notificationList.indexOf((item: any) => item.data.id !== payload.data.id) === -1
                if (notFound) {
                  dispatch(
                    addNotification({ ...payload, id: payload.data.id }),
                  );
                }
              })
              return ids
            }
          )
          .then((ids) => _clearNotifications(ids))
          .then(() => console.log('Data imported successfuly!'));
      }, 2000);
    }

    const subscription = AppState.addEventListener("change", nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === "active"
      ) {
        handleVisibilityChange();
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
      if(timeout){
        clearTimeout(timeout);
      }
    };
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout | null = null; // Initialize with `null`
    const doCheck = async () => {
      const tokenId = await AsyncStorage.getItem(PUSH_NOTIFICATION_TOKEN_ID);
      if (!tokenId && authToken) {
        if (timeout) clearTimeout(timeout); // Check if `timeout` is valid
        timeout = setTimeout(async () => {
          setNotification({
            fcmToken: await AsyncStorage.getItem(PUSH_NOTIFICATION_TOKEN_KEY),
            deviceId: await AsyncStorage.getItem(PUSH_NOTIFICATION_DEVICE_ID),
          });
        }, 2000);
      }
    };

    doCheck().catch(console.error);

    return () => {
      if (timeout) clearTimeout(timeout); // Ensure `timeout` is valid before clearing
    };
    }, [isOnline, authToken]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setIsKeyboardVisible(true);
    });

    const hideSubscription = Keyboard.addListener('keyboardDidHide', () =>
      setIsKeyboardVisible(false),
    );

    _requestPermissions().then();

    // Handle background message tap
    const onNotificationOpenedAppSubscribe =
      messaging.onNotificationOpenedApp(remoteMessage => {
        console.log(
          'Notification opened from background state:',
          remoteMessage?.messageId,
        );
      });

    // Handle initial notification when app was closed
    messaging
      .getInitialNotification()
      .then(async remoteMessage => {
        if (remoteMessage) {
          if (remoteMessage) {
            console.log('Notification saved from quit state:', remoteMessage.messageId);
            await _saveNotificationData(remoteMessage);
          }
        }
      });

    // Foreground Message handled in the background!
    const onMessageSubscription = messaging.onMessage(async remoteMessage => {
      if (remoteMessage && remoteMessage?.messageId) {
        console.log('Message received: ', remoteMessage?.messageId);
        dispatch(
          addNotification({ ...remoteMessage, id: remoteMessage?.data?.id }),
        );
      }
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
      onMessageSubscription;
      onNotificationOpenedAppSubscribe;
    };
  }, []);

  useEffect(() => {
    async function requestPermissionsFlow() {
      if (hasPermissions && !notificationPermissionRequested) {
        await _requestNotificationPermission();
        setNotificationPermissionRequested(true);
      }
      if (hasPermissions && hasNotificationPermissions) {
        await _requestNotifeePermissions();
      }
    }
    requestPermissionsFlow();
  }, [
    hasPermissions,
    hasNotificationPermissions,
    notificationPermissionRequested,
  ]);

  
  useEffect(() => {
    const ids: string[] = [];
    if (notificationClickIds && notificationClickIds.length > 0) {
      notificationClickIds.map(id => {
        if (notificationList.findIndex(a => a.id === id) !== -1) {
          dispatch(removeNotification(id))
          ids.push(id)
        }
      })

      if (ids.length > 0) {
        dispatch(updateClickIds(ids))
      }
    }
  }, [notificationClickIds, notificationList])

  const dismissKeyboard = () => Keyboard.dismiss();

  const handleDeepLink = (url: string) => {
    if (!url) return;
    const parsedUrl = new URL(url.replace("twin://", "http://"));
    const id = parsedUrl.searchParams.get("id");
    id && dispatch(addClickId(id))
  };

  const requestPermissions = () =>
    _requestPermissions()
      .then(() => console.log('Permissions requested'))
      .catch(err => console.log(err));

  const requestNotificationPermission = () =>
    _requestNotificationPermission()
      .then(() => console.log('Notification Permission requested'))
      .catch(err => console.log(err));

  const _saveNotificationData = async (data: any) => {
    try {
      const existingNotifications =
        JSON.parse(
          (await AsyncStorage.getItem(PUSH_NOTIFICATION_OFFLINE_STORAGE_KEY)) ||
          '[]',
        )
      existingNotifications.push(data);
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
    } catch (error) {
      console.error('Failed to save notification data:', error);
    }
  };

  const _getNotifications = async () => {
    try {
      const notifications =
        JSON.parse(await AsyncStorage.getItem(PUSH_NOTIFICATION_OFFLINE_STORAGE_KEY) || '[]');
      return notifications;
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
      return [];
    }
  };

  const _clearNotifications = async (ids: any[]) => {
    try {
      await AsyncStorage.removeItem(PUSH_NOTIFICATION_OFFLINE_STORAGE_KEY);

      // Removing the badge count
      if (Platform.OS === 'ios') {
        notifee
          .setBadgeCount(0)
          .then(() => console.log('Badge count removed!'));
      }

      notifee.cancelAllNotifications(ids)
    } catch (error) {
      console.error('Failed to clear notifications:', error);
    }
  };

  const _requestPermissions = async () => {
    if (!hasPermissions) {
      if (Platform.OS === 'ios') {
        const status = await requestMultiple([
          PERMISSIONS.IOS.MICROPHONE,
          PERMISSIONS.IOS.MEDIA_LIBRARY,
          PERMISSIONS.IOS.PHOTO_LIBRARY,
          PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY,
        ]);
        if (
          status &&
          Object.entries(status).every(([_, value]) => value === 'granted')
        ) {
          setHasPermissions(true);
        } else {
          setHasPermissions(false);
          Alert.alert(
            'Permission Required',
            'Please allow microphone and media library permission to use this feature.',
            [
              {
                text: 'OK',
                onPress: async () => {
                  if (
                    Object.entries(status).find(
                      ([_, value]) => value === 'blocked',
                    )
                  ) {
                    await openSettings().catch(() =>
                      console.log('cannot open settings'),
                    );
                  } else {
                    await _requestPermissions();
                  }
                },
              },
            ],
            { cancelable: false },
          );
        }
      } else {
        const status = await requestMultiple([
          PERMISSIONS.ANDROID.RECORD_AUDIO,
          PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
        ]);
        if (
          status &&
          Object.entries(status).every(([_, value]) => value === 'granted' || value === 'unavailable')
        ) {
          setHasPermissions(true);
        } else {
          setHasPermissions(false);
          {
            Alert.alert(
              'Permission Required',
              'Please allow microphone permission to use this feature.',
              [
                {
                  text: 'OK',
                  onPress: async () => {
                    if (
                      Object.entries(status).find(
                        ([_, value]) => value === 'blocked',
                      )
                    ) {
                      await openSettings().catch(() =>
                        console.log('cannot open settings'),
                      );
                    } else {
                      await _requestPermissions();
                    }
                  },
                },
              ],
              { cancelable: false },
            );
          }
        }
      }
    }
  };

  const _requestNotificationPermission = async () => {
    if (!hasPermissions) return;

    const authorizationStatus = await requestPermission(messaging, {
      alert: true,
      badge: true,
      sound: true,
    });

    const enabled =
      authorizationStatus === FirebaseAuthStatus.AUTHORIZED ||
      authorizationStatus === FirebaseAuthStatus.PROVISIONAL;

    if (enabled) {
      const settings = await notifee.getNotificationSettings();

      if (!hasNotificationPermissions) {
        setHasNotificationPermissions(true);
      }

      const deviceId = await DeviceInfo.getUniqueId();
      const fcmToken = await getToken(messaging);
      await AsyncStorage.setItem(PUSH_NOTIFICATION_TOKEN_KEY, fcmToken);
      await AsyncStorage.setItem(PUSH_NOTIFICATION_TOKEN_ID, '');
      await AsyncStorage.setItem(PUSH_NOTIFICATION_DEVICE_ID, deviceId);
    } else {
      Alert.alert(
        'Permission Required',
        'Please allow push notification permission to use this feature.',
        [
          {
            text: 'OK',
            onPress: async () => {
              if (!enabled) {
                await openSettings().catch(() =>
                  console.log('cannot open settings'),
                );
              } else {
                await _requestNotificationPermission();
              }
            },
          },
        ],
        { cancelable: false },
      );
    }
  };

  const _requestNotifeePermissions = async () => {
    if (Platform.OS === 'android') {
      const permissionStatus = await notifee.requestPermission();

      if (
        permissionStatus.authorizationStatus === AuthorizationStatus.AUTHORIZED
      ) {
        await _setupNotificationChannel();
      } else if (
        permissionStatus.authorizationStatus === AuthorizationStatus.DENIED
      ) {
        console.log('Notification permissions have been denied');
        Alert.alert(
          'Permission Required',
          'Please allow push notification permission to use this feature.',
          [
            {
              text: 'OK',
              onPress: async () => {
                await openSettings().catch(() =>
                  console.log('cannot open settings'),
                );
              },
            },
          ],
          {cancelable: false},
        );
      }
    }

    if (Platform.OS === "ios") {
      const settings = await notifee.requestPermission({
        alert: true,
        sound: true,
        announcement: true,
        carPlay: true,
        // @ts-ignore
        inAppNotificationSettings: false,
      });

      if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
        await _setupNotificationChannel()
      } else {
        console.log('User declined permissions');
      }
    }
  }

  const _setupNotificationChannel = async () => {
    if (!await notifee.isChannelCreated("twin")) {
      await notifee.createChannel({
        id: 'twin',
        name: 'twin channel',
        vibration: true,
        importance: AndroidImportance.HIGH,
        vibrationPattern: [300, 500],
      });
    }
  }

  return (
    <AppContext.Provider
      value={{
        isKeyboardVisible,
        dismissKeyboard,
        authToken,
        hasPermissions,
        hasNotificationPermissions,
        requestPermissions,
        requestNotificationPermission,
        isChatBoxFocused,
        setIsChatBoxFocused,
        stationaryIsOpen,
        setStationaryIsOpen,
      }}>
      <AntProvider locale={enUS}>{children}</AntProvider>
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('AppContext must be used inside the AppProvider');
  }

  return context;
};
