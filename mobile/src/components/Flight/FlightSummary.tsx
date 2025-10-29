import {View, Text, StyleSheet} from 'react-native';
import FlightIcon from '@twin-shared/lib/assets/flight.svg';
import React, {useContext} from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface SummaryProps {
  arrival_airport: string;
  arrival_time: string;
  departure_airport: string;
  departure_time: string;
  duration: string;
  next_day: string;
  number_of_stops: string;
  price: string;
}

const FlightImage = ({styles}: any) => {
  return (
    <View style={styles.flightImage}>
      <FlightIcon width={20} height={12} />
    </View>
  );
};

export const FlightSummary = ({component}: {component: any}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const args: SummaryProps = component.args;
  const fontSizeForStyle1 = StyleSheet.flatten(styles.font14)?.fontSize;
  const fontSizeForStyle2 = StyleSheet.flatten(styles.font12)?.fontSize;
  const fontSizeForStyle3 = StyleSheet.flatten(styles.font10)?.fontSize;
  
  return (
    <View style={{...styles.flexcontainer, ...styles.container}}>
      <View>
        <View style={{...styles.flexcontainer, ...styles.container}}>
          <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize:  fontSizeForStyle1 * fontScale}]}>{args.arrival_time}</Text>
          <View style={styles.flexRow}>
            <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize:  fontSizeForStyle1 * fontScale}]}>{args.departure_time}</Text>
            <Text allowFontScaling={allowFontScaling} style={{...styles.font10, fontSize:  fontSizeForStyle3 * fontScale}}>{args.next_day}</Text>
          </View>
        </View>

        <View style={[styles.flexcontainer]}>
          <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize:  fontSizeForStyle2 * fontScale}]}>{args.departure_airport}</Text>
          <FlightImage styles={styles} />
          <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize:  fontSizeForStyle2 * fontScale}]}>{args.duration}</Text>
          <FlightImage styles={styles} />
          <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize:  fontSizeForStyle2 * fontScale}]}>{args.arrival_airport}</Text>
        </View>
      </View>

      <View>
        <Text allowFontScaling={allowFontScaling} style={{...styles.font14, ...styles.textAlign, fontSize:  fontSizeForStyle1 * fontScale}}>
          {args.price}
        </Text>
        <Text allowFontScaling={allowFontScaling} style={{...styles.font12, ...styles.textAlign, fontSize:  fontSizeForStyle2 * fontScale}}>
          {args.number_of_stops}
        </Text>
      </View>
    </View>
  );
};
