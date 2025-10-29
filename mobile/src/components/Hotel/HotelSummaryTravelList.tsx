import {StyleSheet, Text, View} from 'react-native';
import HomeSvg from '@twin-shared/lib/assets/home.svg';
import React, {useContext} from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface HotelTravelListSummaryProps {
  location: string;
  checkin_date: string;
  checkin_time: string;
  price: string;
  checkout_date: string;
  checkout_time: string;
  price_base: string;
  rating: string;
  hotel_name: string;
}

export const HotelSummaryTravelList = ({component}: {component: any}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const args: HotelTravelListSummaryProps = component.args;
  const fontSizeForStyle1 = StyleSheet.flatten(styles.font14)?.fontSize;
  const fontSizeForStyle2 = StyleSheet.flatten(styles.font12)?.fontSize;
  const fontSizeForStyle3 = StyleSheet.flatten(styles.font10)?.fontSize;
  
  return (
    <>
      <View style={{...styles.flexcontainer, ...styles.textJustify}}>
        <View style={styles.summaryHeader}>
          <View style={{...styles.flexcontainer, ...styles.textCenter}}>
            <HomeSvg width={36} />
          </View>
          <Text allowFontScaling={allowFontScaling} style={{...styles.font14, fontSize: 15 * fontScale}}>{args.location}</Text>
          <View>
            <View style={{...styles.flexcontainer, ...styles.textBaseLine, flexDirection: fontScale > 1.5 ? 'column': 'row'}}>
              <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize: fontSizeForStyle1 * fontScale}]}>{args.checkin_date}</Text>
              <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize: fontSizeForStyle2 * fontScale}]}>{args.checkin_time}</Text>
            </View>

            <View style={{...styles.flexcontainer, ...styles.textBaseLine, flexDirection: fontScale > 1.5 ? 'column': 'row'}}>
              <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize: fontSizeForStyle1 * fontScale}]}>{args.checkout_date}</Text>
              <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize: fontSizeForStyle2 * fontScale}]}>{args.checkout_time}</Text>
            </View>
          </View>
        </View>
        <View>
          <Text allowFontScaling={allowFontScaling} style={{...styles.font14, ...styles.textRight, fontSize: fontSizeForStyle1 * fontScale}}>
            {args.price}
          </Text>
          <Text allowFontScaling={allowFontScaling} style={{...styles.font12, ...styles.textRight, fontSize: fontSizeForStyle2 * fontScale}}>
            {args.price_base}
          </Text>
        </View>
      </View>

      <View style={{...styles.flexcontainer, paddingLeft: 5}}>
        <Text allowFontScaling={allowFontScaling} style={{...styles.summaryRating, fontSize: fontSizeForStyle3 * fontScale}}>{`${args.rating}`}</Text>
        <Text allowFontScaling={allowFontScaling} style={{...styles.hotelName,  fontSize: fontSizeForStyle1 * fontScale}}> {args.hotel_name} </Text>
      </View>
    </>
  );
};
