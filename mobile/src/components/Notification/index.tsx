import { useContext, useEffect, useRef, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
 import { 
  StationaryType,
} from '@twin-shared';
import { Button } from '@ant-design/react-native';
import { CloseOutlinedSvg, DownOutlinedSvg } from '../../assets/svg';
import { Modal } from 'react-native';
import { TouchableWithoutFeedback } from 'react-native';
import React from 'react';
import useStyles from './styleSheet';
import { ThemeContext } from '../../providers/ThemeProvider';
import { AppDispatch, RootState, useAppDispatch } from '../../app/store';
import { markAsRead, removeNotification, setExpand } from '../../features/notification';
import { useSelector } from 'react-redux';
import { AppText } from '../AppText';
import { useAppContext } from '../../providers';

export const Notification = ({
  icon,
  iconViewStyle,
  onActionClick,
}: {
  icon: any;
  iconViewStyle?: ViewStyle;
  onActionClick: (action: string) => void;
}) => {
  const { theme, allowFontScaling } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {stationaryIsOpen, setStationaryIsOpen} = useAppContext();  
  const modelRef = useRef<any>();
  const dispatch: AppDispatch = useAppDispatch();
  const notificationList = useSelector(
    (state: RootState) => state.notification.list,
  );
  const unreadCount = useSelector(
    (state: RootState) => state.notification.unreadCount,
  );
  const icons: any = {
    happy_face: require('@twin-shared/lib/assets/icons/happy_face.png'),
    snooze: require('@twin-shared/lib/assets/icons/snooze.png'),
    unhappy_face: require('@twin-shared/lib/assets/icons/unhappy_face.png')
  };

  useEffect(() => {
    modelRef.current?.forceUpdate();
  }, []);

  const handleOutsideClick = () => {
    setStationaryIsOpen(null);
  };

  const handleInsideClick = (ev: any) => {
    ev.stopPropagation();
  };

  const handleMarkAsRead = (id: string) => dispatch(markAsRead(id));

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null; // Initialize with `null`

    if (notificationList && notificationList.length > 0) {
      intervalId = setInterval(() => {
        const now = Date.now();
        const ids = notificationList
          .filter((item) => {
            const ttl = parseInt(item.data.ttl)
            if (ttl > 0) {
              if ((+item.data.date_time * 1000) + ttl * 1000 < now) {
                return true;
              }
            }
            return false;
          }).map(item => item.data.id)
        ids.map(id => dispatch(removeNotification(id)));
      }, 60000);
    }

    // return () => clearInterval(intervalId);
    return () => {
      if (intervalId) clearTimeout(intervalId); // Ensure `timeout` is valid before clearing
    };
  }, [notificationList.length])

  if (notificationList.length === 0) return <></>;

  const Dropdown = ({ item }: { item: any }) => {
    const [actions, setActions] = useState<Array<any>>([]);

    useEffect(() => {
      if (item.data && item.data.meta_data) {
        const meta_data = JSON.parse(item.data.meta_data);
        setActions(meta_data.actions);
      }
    }, [item.data]);

    return (
      <TouchableOpacity activeOpacity={1} style={{ ...styles.notifiactionItem }} onPress={() => {
        dispatch(setExpand(item.id))
        handleMarkAsRead(item.id)
      }}>
        <View
          style={{ ...styles.notificationHeader }}
        >
          <Image
            source={require('@twin-shared/lib/assets/icons/twin.png')}
            style={styles.notificationImage}
          />
          <View style={styles.notificationHeaderPanel}>
            <Text allowFontScaling={allowFontScaling}  style={styles.notificationHeaderMessageTitle}>{item.data?.title}</Text>
            {!item.expand && <Text allowFontScaling={allowFontScaling}  style={styles.notificationHeaderMessageBody} numberOfLines={1} ellipsizeMode="tail">{item.data?.body}</Text>}
          </View>
          <View style={styles.notificationExpandIconPanel}>
            {item.expand && (
              <CloseOutlinedSvg
                style={styles.notificationExpandIcon}
                fill={theme.colors.textPrimary}
                onPress={() => {
                  item.expand && dispatch(removeNotification(item.id));
                }}
              />
            )}

            {!item.expand && (
              <DownOutlinedSvg
                style={styles.notificationExpandIcon}
                fill={theme.colors.textPrimary}
                onPress={() => {
                  item.expand && dispatch(removeNotification(item.id));
                }}
              />
            )}

          </View>

        </View>

        {item.expand && (
          <View>
            <View>
              <Text allowFontScaling={allowFontScaling} style={styles.notificationBodyMessageBody}> {item.data?.body}</Text>
            </View>
            {actions.length > 0 && <View style={styles.notificationBodyActionPanel}>
              {actions.map((action, key) => (
                <View style={{ ...styles.notificationButtonContainer, flexDirection: action?.label_icon_position === "left" ? 'row-reverse' : 'row' }}>
                  <View style={{ width: "90%" }} >
                    <Button key={key}
                      onPress={() => {
                        onActionClick && onActionClick(action);
                        dispatch(removeNotification(item.id));
                      }}
                      style={{ backgroundColor: theme.colors.primary, height: 35 }}>
                      <AppText style={{ ...styles.font14, color: theme.colors.textPrimary }}>
                        {action.label}
                      </AppText>
                    </Button>
                  </View>
                  <Image
                    source={icons[action.label_icon] ?? ''}
                    style={styles.notificationImage}
                  />
                </View>
              ))}
            </View>}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const isBluredIcon=  stationaryIsOpen === StationaryType.LIST ||stationaryIsOpen === StationaryType.CART ; 
  return (
    <View style={{ ...styles.positionStyle , ...{opacity: isBluredIcon?0.2:1} }}>
       <View style={{ ...styles.flexRow }}>
        <Pressable
          onPress={() => {
            if(!isBluredIcon){
              setStationaryIsOpen(StationaryType.NOTIFICATION);  
            }
          }}>
          <View style={[styles.icon, iconViewStyle]}>{icon}</View>

          {unreadCount > 0 && (
            <View
              style={styles.notificationCountPanel}>
              <View
                style={{
                  ...styles.notificationCountContainer,
                  width: unreadCount > 9 ? 20 : 13,
                }}>
                <Text allowFontScaling={allowFontScaling} style={styles.notificationCountText}>
                  {unreadCount < 100 ? unreadCount : '99+'}
                </Text>
              </View>
            </View>
          )}
        </Pressable>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        ref={modelRef}
        visible={stationaryIsOpen=== StationaryType.NOTIFICATION}
        onRequestClose={() => {
          setStationaryIsOpen(null);
        }}
        onDismiss={()=>{
           setStationaryIsOpen(null);
        }}
        >
        <TouchableWithoutFeedback onPress={handleOutsideClick}>
          <View style={styles.modalOverlay}>
            <View
              style={{
                paddingTop: Platform.OS === 'ios' ? 115 : 55,
                paddingHorizontal: 20,
                flex: 1,
                paddingBottom: 10,
              }}>
              <ScrollView style={{ flex: 1 }} horizontal={false} showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false} >
                <TouchableWithoutFeedback onPress={handleInsideClick}>
                  <View>
                    {stationaryIsOpen && (
                      <View
                        style={{
                          gap: 5,
                        }}>
                        {notificationList.map((item, index) => (
                          <Dropdown key={`notification-${index}`} item={item} />
                        ))}
                      </View>
                    )}
                  </View>
                </TouchableWithoutFeedback>
              </ScrollView>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};
