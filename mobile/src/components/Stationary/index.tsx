import {useContext, useEffect, useRef, useState} from 'react';
import {Platform, Pressable, ScrollView, StatusBar, View, ViewStyle} from 'react-native';
import {
  StationaryActionType,
  StationaryPositionType,
  StationaryType,
} from '@twin-shared';
import {Modal} from 'react-native';
import {TouchableWithoutFeedback,Image} from 'react-native';
import React from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers/ThemeProvider';
import {UiComponent} from '../../features/message/UiComponent';
import {IMessage} from '@twin-shared';
import {CloseSvg} from '../../assets/svg';
import {ExtraInfo} from '../../components';
import {useExtraInfoTooltip} from '../../providers/ExtraInfoProvider';
import {useAppContext} from '../../providers/AppProvider';
import {useSafeAreaInsets } from 'react-native-safe-area-context';

export const Stationary = ({
  component,
  icon,
  iconViewStyle,
  type,
}: {
  component: any;
  icon: any;
  iconViewStyle?: ViewStyle;
  type: StationaryType;
}) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {header, content, action, position, message_id} = component;
  const {stationaryIsOpen, setStationaryIsOpen} = useAppContext();
  const [expandList, setExpandList] = useState<boolean>(true);
  const modelRef = useRef<any>();
  const {
    extraInfo,
    closeExtraInfo,
    offset = {x: 0, y: 0},
  } = useExtraInfoTooltip();

  if (!component || Object.keys(component).length == 0) return <></>;

  if (action === StationaryActionType.HIDE) return <></>;

  let positionStyle = {},
    iconStyle = {};
  if (position === StationaryPositionType.TOP_LEFT) {
    positionStyle = styles.position;
    iconStyle = styles.flexStart;
  } else if (position === StationaryPositionType.TOP_RIGHT) {
    positionStyle = {top: 0, right: 3};
    iconStyle = styles.flexEnd;
  } else {
    return <></>;
  }

  useEffect(() => {
    modelRef.current?.forceUpdate();
  }, [header, content, action, position, message_id]);

  const handleOutsideClick = () => {
    setStationaryIsOpen(null);
    closeExtraInfo();
  };

  const handleInsideClick = (ev: any) => {
    ev.stopPropagation();
  };
  const insets = useSafeAreaInsets(); 

  const isBluredIcon = stationaryIsOpen !== type && stationaryIsOpen !== null;
  return (<View 
     style={{...positionStyle, ...styles.positionStyle , ...{opacity: isBluredIcon ? 0.2 : 1 } }}
    >
      <View style={{...styles.flexRow, ...iconStyle}}>
        <Pressable
          onPress={() => {
            if(!isBluredIcon){
              closeExtraInfo();
               setStationaryIsOpen(type);
            }
          }}>
          <View style={[styles.icon, iconViewStyle]}>{icon}</View>
        </Pressable>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        ref={modelRef}
        statusBarTranslucent={true}  
        visible={stationaryIsOpen === type}
        onDismiss={()=>{
          closeExtraInfo();
          setStationaryIsOpen(null);
        }}
        onRequestClose={() => {
          closeExtraInfo();
          setStationaryIsOpen(null);
        }}>
        <TouchableWithoutFeedback onPress={handleOutsideClick}>
          <View style={styles.modalOverlay}>
            <View
              style={{
                marginTop: Platform.OS === 'ios' ? 55 + insets.top : 55 + (StatusBar.currentHeight ?? 0), 
                paddingHorizontal: 20,
                flex: 1,
                paddingBottom: 10,
              }}>
             <View style={{flex:1, borderRadius:20, overflow:'hidden'}}>
              <ScrollView style={{flex: 1}} horizontal={false}>
                <TouchableWithoutFeedback onPress={handleInsideClick}>
                  <View style={{...styles.shadow}}>
                    <Pressable onPress={() => setExpandList(!expandList)}>
                    <View style={styles.header}>
                        <Image
                          resizeMode='contain'
                          style={{
                            width: 8, height: 8,
                            tintColor: theme.colors.textPrimary
                          }}
                          source={expandList ? require('@twin-shared/lib/assets/icons/down.png') : require('@twin-shared/lib/assets/icons/up_arrow.png')} /> 
                      <View style={{flex: 1}}>
                        <UiComponent
                          message={{payload: header} as IMessage}
                          message_id={message_id}
                        />
                      </View> 
                      
                    </View>
                    </Pressable>
                    {stationaryIsOpen === type && expandList && (
                      <View style={styles.contentContainer}>
                        <UiComponent
                          message={{payload: content} as IMessage}
                          message_id={message_id}
                        />
                      </View>
                    )}
                  </View>
                </TouchableWithoutFeedback>
              </ScrollView>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
        {extraInfo && (
          <View
            style={{
              ...styles.extraInfoModalOverlay,
              top: offset.y - 115 > 100 ? offset.y - 115 : offset.y + 25,
            }}>
            <TouchableWithoutFeedback onPress={() => closeExtraInfo()}>
              <View style={{...styles.modalView}}>
                <View style={styles.extraInfoSubView}>
                  <Pressable onPress={() => closeExtraInfo()}>
                    <CloseSvg
                      width="25px"
                      height={'25px'}
                      fill={theme.colors.textPrimary}
                    />
                  </Pressable>
                </View>
                <ScrollView style={{maxHeight: 300}} horizontal={false}>
                  <ExtraInfo info={extraInfo} />
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        )}
      </Modal>
    </View>
  );
};
