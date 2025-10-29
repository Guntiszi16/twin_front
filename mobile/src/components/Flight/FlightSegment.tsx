import React, {useContext} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface SegmentProps {
  departure_time: string;
  departure_next_day: string;
  departure_airport: string;
  departure_city: string;
  duration: string;
  arrival_time: string;
  arrival_next_day: string;
  arrival_airport: string;
  arrival_city: string;
  carrier: string;
  flight_number: string;
}


export const FlightSegment = ({component}: {component: any}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const args: SegmentProps = component.args;

  const fontSizeForStyle1 = StyleSheet.flatten(styles.font14)?.fontSize;
  const fontSizeForStyle2 = StyleSheet.flatten(styles.font12)?.fontSize;
  const fontSizeForStyle3 = StyleSheet.flatten(styles.font10)?.fontSize;

  return (
    <View>
      <View style={styles.flexcontainer}>
        <View style={styles.flexRow}>
          <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize: fontSizeForStyle1 * fontScale}]}>{args.departure_time}</Text>
          <Text allowFontScaling={allowFontScaling} style={[styles.font10, {fontSize: fontSizeForStyle3 * fontScale}]}>{args.departure_next_day}</Text>
        </View>
        <Text allowFontScaling={allowFontScaling} style={[styles.font14,  {fontSize: fontSizeForStyle1 * fontScale}]}>{args.departure_airport}</Text>
        <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize: fontSizeForStyle1 * fontScale}]}>{args.departure_city}</Text>
      </View>

      <View style={styles.flexcontainer}>
        <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize: fontSizeForStyle2 * fontScale}]}>{args.duration}</Text>
      </View>

      <View style={styles.flexcontainer}>
        <View style={styles.flexRow}>
          <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize: fontSizeForStyle1 * fontScale}]}>{args.arrival_time}</Text>
          <Text allowFontScaling={allowFontScaling} style={[styles.font10, {fontSize: fontSizeForStyle3 * fontScale}]}>{args.arrival_next_day}</Text>
        </View>
        <Text allowFontScaling={allowFontScaling} style={[styles.font14,  {fontSize: fontSizeForStyle1 * fontScale}]}>{args.arrival_airport}</Text>
        <Text allowFontScaling={allowFontScaling} style={[styles.font14,  {fontSize: fontSizeForStyle1 * fontScale}]}>{args.arrival_city}</Text>
      </View>

      <View style={styles.flexcontainer}>
        <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize: fontSizeForStyle2 * fontScale}]}>{args.flight_number}</Text>
      </View>
    </View>
  );
};
