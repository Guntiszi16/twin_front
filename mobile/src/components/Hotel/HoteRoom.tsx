import {
  View,
  Image,
  Text,
  Pressable,
  TouchableWithoutFeedback,
  ScrollView,
  Modal,
  StyleSheet,
} from 'react-native';
import {TruncateText} from '../../components/TruncateText';
import {InfoSvg} from '../../assets/svg/info';
import React, {useContext, useRef} from 'react';
import {useExtraInfoTooltip} from '../../providers/ExtraInfoProvider';
import useStyles from './styleSheet';
import {CloseSvg} from '../../assets/svg';
import {ExtraInfo} from './ExtraInfo';
import {ThemeContext, useAppContext} from '../../providers';

interface HotelRoomProps {
  photo: string;
  price: string;
  price_base: string;
  beds: [];
  sleeps: string;
  room_name: string;
  extra_info: any;
}

export const HotelRoom = ({component}: {component: any}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const infoSvgIconRef = useRef<any>();
  const args: HotelRoomProps = component.args;
  const {stationaryIsOpen} = useAppContext();
  const iconColor = '#888888';
  const {
    extraInfo,
    setExtraInfo,
    closeExtraInfo,
    offset = {x: 0, y: 0},
    id,
  } = useExtraInfoTooltip();
  const handleOpenInfoDlg = () => {
    infoSvgIconRef.current?.measureInWindow(
      //@ts-ignore
      (x, y) => {
        setExtraInfo({
          extra_info: args.extra_info,
          offset: {x, y},
          id: component.comp_id,
        });
      },
    );
  };
  const fontSizeForStyle1 = StyleSheet.flatten(styles.font14)?.fontSize;
  const fontSizeForStyle2 = StyleSheet.flatten(styles.font12)?.fontSize;
  const fontSizeForStyle3 = StyleSheet.flatten(styles.font10)?.fontSize;

  return (
    <>
      <View>
        <View style={styles.flexRowWithGap}>
          <Image source={{uri: args.photo}} style={styles.photo} />

          <View style={styles.hotelRoomView}>
            <View style={styles.hotelRoomSubView}>
              <View style={styles.flex}>
                <Pressable onPress={() => handleOpenInfoDlg()}>
                  <View
                    ref={infoSvgIconRef}
                    collapsable={false}
                    style={{marginTop: 15}}>
                    <InfoSvg
                      width="20px"
                      height={'20px'}
                      fill={iconColor}
                      stroke={iconColor}
                    />
                  </View>
                </Pressable>
              </View>
              <View style={styles.trunTextView}>
                <TruncateText
                  style={{...styles.font14, ...styles.textRight}}
                  text={args.price}
                />
                <TruncateText
                  style={{...styles.font12, ...styles.textRight}}
                  text={args.price_base}
                />
              </View>
            </View>

            <View style={styles.textView}>
              <Text allowFontScaling={allowFontScaling} style={{...styles.font14, fontSize: fontSizeForStyle1 * fontScale}}>{args.beds.join(', ')}</Text>
              <Text allowFontScaling={allowFontScaling} style={{...styles.font12, fontSize: fontSizeForStyle2 * fontScale}}>{args.sleeps}</Text>
            </View>
          </View>
        </View>

        <Text allowFontScaling={allowFontScaling} style={{...styles.font14, fontSize: fontSizeForStyle1 * fontScale}}>{args.room_name}</Text>
      </View>
      {extraInfo && !stationaryIsOpen && id == component.comp_id && (
        <Modal
          animationType="fade"
          transparent={true}
          visible={true}
          onRequestClose={() => {}}>
          <View
            style={{
              ...styles.extraInfoModalOverlay,
              top: offset.y - 115 > 100 ? offset.y - 120 : offset.y + 25,
            }}>
            <TouchableWithoutFeedback onPress={() => closeExtraInfo()}>
              <View style={{...styles.modalView}}>
                <View style={styles.modalSubView}>
                  <Pressable onPress={() => closeExtraInfo()}>
                    <CloseSvg
                      width="25px"
                      height={'25px'}
                      fill={theme?.colors.textPrimary}
                    />
                  </Pressable>
                </View>
                <ScrollView style={styles.extraInfo} horizontal={false}>
                  <ExtraInfo info={extraInfo} />
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </Modal>
      )}
    </>
  );
};
